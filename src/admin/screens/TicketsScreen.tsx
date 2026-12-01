import { useCallback, useEffect, useMemo, useRef, useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import {
	apiErrorMessage,
	assignTicket,
	bulkDeleteTickets,
	bulkSetTicketStatus,
	createTicket,
	fetchAgents,
	fetchMacros,
	fetchTicket,
	fetchTicketCategories,
	fetchTicketOrder,
	deleteView,
	fetchTickets,
	fetchViews,
	mergeTicket,
	splitTicket,
	saveView,
	formatBytes,
	linkTicketOrder,
	refundOrder,
	replyTicket,
	resendOrderInvoice,
	ticketsExportUrl,
	type SavedView,
	type TicketFilters,
	uploadTicketAttachment,
	updateTicketPriority,
	updateTicketStatus,
} from '../api';
import { FormAnswers } from '../components/FormFields';
import { IconFileGeneric, IconPaperclip } from '../components/Icons';
import { SkeletonPanel } from '../components/Skeleton';
import {
	adminContext,
	getBulkActions,
	Slot,
	useExtensions,
	type BulkActionRegistration,
	type TicketDetailContext,
} from '../extensions';
import type {
	Agent,
	CannedReply,
	OrderSnapshot,
	Ticket,
	TicketAttachment,
	TicketCategory,
} from '../types';

/**
 * Substitute known canned-reply placeholders using the currently open
 * ticket. Unrecognized {tokens} are left as-is rather than blanked out.
 */
function applyMacroPlaceholders( body: string, ticket: Ticket, agentName: string ): string {
	return body
		.split( '{customer_name}' )
		.join( ticket.customer_name || ticket.customer_email )
		.split( '{customer_email}' )
		.join( ticket.customer_email )
		.split( '{order_id}' )
		.join( ticket.order_id ? `#${ ticket.order_id }` : '' )
		.split( '{agent_name}' )
		.join( agentName );
}

// Must match AttachmentService::max_size() on the server (default 5 MB).
// If the server-side default changes, update this constant to match.
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [ 'jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf', 'txt' ];

type AssigneeFilter = 'all' | 'unassigned' | 'mine';

type Props = {
	onToast: ( message: string, tone?: 'ok' | 'danger' ) => void;
};

function statusTone( status: string ): string {
	if ( status === 'open' ) {
		return 'warn';
	}
	if ( status === 'pending' ) {
		return 'info';
	}
	if ( status === 'resolved' || status === 'closed' ) {
		return 'ok';
	}
	return 'neutral';
}

// Reuses the same .itsdesk-badge tone classes as statusTone() above —
// warn/danger already read as amber/red, no new badge CSS needed.
function priorityTone( priority: string ): string {
	if ( priority === 'urgent' ) {
		return 'danger';
	}
	if ( priority === 'high' ) {
		return 'warn';
	}
	return 'neutral';
}

function labelPriority( priority: string ): string {
	if ( priority === 'urgent' ) {
		return __( 'Urgent', 'deskovi' );
	}
	if ( priority === 'high' ) {
		return __( 'High', 'deskovi' );
	}
	if ( priority === 'low' ) {
		return __( 'Low', 'deskovi' );
	}
	return __( 'Normal', 'deskovi' );
}

function formatWhen( value: string ): string {
	if ( ! value ) {
		return '—';
	}
	const date = new Date( value );
	if ( Number.isNaN( date.getTime() ) ) {
		return value;
	}
	return date.toLocaleString( undefined, {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	} );
}

function labelStatus( value: string ): string {
	return value ? value.charAt( 0 ).toUpperCase() + value.slice( 1 ) : value;
}

export function TicketsScreen( { onToast }: Props ) {
	useExtensions();
	const [ tickets, setTickets ] = useState< Ticket[] >( [] );
	const [ totalTickets, setTotalTickets ] = useState( 0 );
	const [ page, setPage ] = useState( 1 );
	const [ totalPages, setTotalPages ] = useState( 1 );
	const [ searchInput, setSearchInput ] = useState( '' );
	const [ search, setSearch ] = useState( '' );
	const PER_PAGE = 20;
	const [ categories, setCategories ] = useState< TicketCategory[] >( [] );
	const [ agents, setAgents ] = useState< Agent[] >( [] );
	const [ assigneeFilter, setAssigneeFilter ] = useState< AssigneeFilter >( 'all' );
	const [ statusFilter, setStatusFilter ] = useState( '' );
	const [ priorityFilter, setPriorityFilter ] = useState( '' );
	const [ categoryFilter, setCategoryFilter ] = useState( '' );
	const [ extra, setExtraState ] = useState< Record< string, string > >( {} );
	const [ views, setViews ] = useState< SavedView[] >( [] );
	const [ viewName, setViewName ] = useState< string | null >( null );
	const [ mergeOpen, setMergeOpen ] = useState( false );
	const [ mergeSearch, setMergeSearch ] = useState( '' );
	const [ mergeResults, setMergeResults ] = useState< Ticket[] >( [] );
	const [ splitMessageId, setSplitMessageId ] = useState< string | null >( null );
	const [ splitSubject, setSplitSubject ] = useState( '' );
	const [ selectedId, setSelectedId ] = useState< string | null >( null );
	const [ selected, setSelected ] = useState< Ticket | null >( null );
	const [ loading, setLoading ] = useState( true );
	const [ busy, setBusy ] = useState( false );
	const [ showCreate, setShowCreate ] = useState( false );

	const currentUserId = window.itsdeskAdmin?.currentUserId ?? 0;
	const currentUserName = window.itsdeskAdmin?.currentUserName ?? '';
	const canManageOrders = window.itsdeskAdmin?.canManageOrders ?? false;
	const restRoot = window.itsdeskAdmin?.restRoot ?? '';

	const [ subject, setSubject ] = useState( '' );
	const [ body, setBody ] = useState( '' );
	const [ category, setCategory ] = useState( 'order' );
	const [ orderId, setOrderId ] = useState( '' );
	const [ replyBody, setReplyBody ] = useState( '' );
	const [ replyInternal, setReplyInternal ] = useState( false );
	const [ orderContext, setOrderContext ] = useState< OrderSnapshot | null >( null );
	const [ orderLoading, setOrderLoading ] = useState( false );
	const [ refundAmount, setRefundAmount ] = useState( '' );
	const [ refundReason, setRefundReason ] = useState( '' );
	const [ linkOrderId, setLinkOrderId ] = useState( '' );
	const [ showTimeline, setShowTimeline ] = useState( false );
	const [ pendingFiles, setPendingFiles ] = useState< File[] >( [] );
	const [ uploadingFiles, setUploadingFiles ] = useState( false );
	const fileInputRef = useRef< HTMLInputElement >( null );
	const [ macros, setMacros ] = useState< CannedReply[] >( [] );
	const [ selectedIds, setSelectedIds ] = useState< string[] >( [] );

	const resolvedAssignee =
		assigneeFilter === 'mine' ? String( currentUserId ) : assigneeFilter;

	const filters: TicketFilters = useMemo(
		() => ( { search, assignee: resolvedAssignee, status: statusFilter, priority: priorityFilter, category: categoryFilter, x: extra } ),
		[ search, resolvedAssignee, statusFilter, priorityFilter, categoryFilter, extra ]
	);
	const hasFilters = search !== '' || resolvedAssignee !== 'all' || statusFilter !== '' || priorityFilter !== '' || categoryFilter !== '' || Object.keys( extra ).length > 0;

	const setExtra = useCallback( ( key: string, value: string ) => {
		setExtraState( ( cur ) => {
			const next = { ...cur };
			if ( value ) {
				next[ key ] = value;
			} else {
				delete next[ key ];
			}
			return next;
		} );
	}, [] );

	const loadTickets = useCallback( () => {
		setLoading( true );
		fetchTickets( { page, per_page: PER_PAGE, ...filters } )
			.then( ( res ) => {
				setTickets( res.tickets || [] );
				setTotalTickets( res.total );
				setTotalPages( res.total_pages || 1 );
				setLoading( false );
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setLoading( false );
			} );
	}, [ page, filters, onToast ] );

	useEffect( () => {
		loadTickets();
	}, [ loadTickets ] );

	// One-time lookups, unrelated to ticket list pagination/filtering.
	useEffect( () => {
		Promise.all( [ fetchTicketCategories(), fetchAgents() ] )
			.then( ( [ catRes, agentRes ] ) => {
				setCategories( catRes.categories || [] );
				setAgents( agentRes.agents || [] );
				if ( catRes.categories?.[ 0 ] && ! category ) {
					setCategory( catRes.categories[ 0 ].id );
				}
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [] );

	useEffect( () => {
		fetchMacros()
			.then( ( data ) => setMacros( data ) )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [] );

	// Debounce search input into the value that actually triggers a fetch.
	useEffect( () => {
		const t = setTimeout( () => setSearch( searchInput.trim() ), 300 );
		return () => clearTimeout( t );
	}, [ searchInput ] );

	// Reset to page 1 whenever a filter changes.
	useEffect( () => {
		setPage( 1 );
	}, [ filters ] );

	useEffect( () => {
		fetchViews()
			.then( ( res ) => setViews( res.views ) )
			.catch( () => setViews( [] ) );
	}, [] );

	const clearFilters = () => {
		setSearchInput( '' );
		setSearch( '' );
		setAssigneeFilter( 'all' );
		setStatusFilter( '' );
		setPriorityFilter( '' );
		setCategoryFilter( '' );
		setExtraState( {} );
	};

	const applyView = ( view: SavedView ) => {
		const f = view.filters;
		setSearchInput( f.search );
		setSearch( f.search );
		setAssigneeFilter( f.assignee === 'unassigned' ? 'unassigned' : f.assignee === String( currentUserId ) ? 'mine' : 'all' );
		setStatusFilter( f.status );
		setPriorityFilter( f.priority );
		setCategoryFilter( f.category );
		setExtraState( f.extra ?? {} );
	};

	const onSaveView = () => {
		const name = ( viewName ?? '' ).trim();
		if ( ! name ) {
			return;
		}
		saveView( name, filters )
			.then( ( res ) => {
				setViews( res.views );
				setViewName( null );
				onToast( __( 'View saved.', 'deskovi' ) );
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
	};

	const onDeleteView = ( id: string ) => {
		deleteView( id )
			.then( ( res ) => setViews( res.views ) )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
	};

	// Clear bulk selection whenever the list reloads (new page/search/filter,
	// or after a bulk action completes) so stale ids from a previous page
	// or state can't silently carry over.
	useEffect( () => {
		setSelectedIds( [] );
	}, [ tickets ] );

	const onInsertMacro = ( macroId: string ) => {
		if ( ! selected || ! macroId ) {
			return;
		}
		const macro = macros.find( ( m ) => m.id === macroId );
		if ( ! macro ) {
			return;
		}
		const inserted = applyMacroPlaceholders( macro.body, selected, currentUserName );
		setReplyBody( ( current ) => ( current ? `${ current }\n${ inserted }` : inserted ) );
	};

	const openTicket = ( id: string ) => {
		setSelectedId( id );
		setShowCreate( false );
		setBusy( true );
		setOrderContext( null );
		setShowTimeline( false );
		setLinkOrderId( '' );
		Promise.all( [ fetchTicket( id ), fetchTicketOrder( id ) ] )
			.then( ( [ ticket, orderRes ] ) => {
				setSelected( ticket );
				setOrderContext( orderRes.order || null );
				setLinkOrderId(
					orderRes.order_id ? String( orderRes.order_id ) : ''
				);
				setBusy( false );
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	// Candidates to merge into: the customer's other tickets first, then whatever is searched for.
	useEffect( () => {
		if ( ! mergeOpen || ! selected ) {
			return;
		}
		const term = mergeSearch.trim() || selected.customer_email;
		const handle = window.setTimeout( () => {
			fetchTickets( { per_page: 8, search: term } )
				.then( ( res ) => setMergeResults( ( res.tickets || [] ).filter( ( t ) => t.id !== selected.id ) ) )
				.catch( () => setMergeResults( [] ) );
		}, 250 );
		return () => window.clearTimeout( handle );
	}, [ mergeOpen, mergeSearch, selected ] );

	useEffect( () => {
		setMergeOpen( false );
		setMergeSearch( '' );
		setMergeResults( [] );
		setSplitMessageId( null );
	}, [ selectedId ] );

	const onSplit = () => {
		if ( ! selected || ! splitMessageId ) {
			return;
		}
		setBusy( true );
		splitTicket( selected.id, splitMessageId, splitSubject.trim() )
			.then( ( res ) => {
				onToast( __( 'Ticket split.', 'deskovi' ) );
				setSplitMessageId( null );
				loadTickets();
				openTicket( res.new_ticket.id );
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	const onMerge = ( target: Ticket ) => {
		if ( ! selected ) {
			return;
		}
		// eslint-disable-next-line no-alert
		if ( ! window.confirm( sprintf( /* translators: 1: this ticket, 2: the ticket it goes into */ __( 'Move all messages and files of "%1$s" into "%2$s" and delete "%1$s"? This cannot be undone. Nobody is emailed.', 'deskovi' ), selected.subject, target.subject ) ) ) {
			return;
		}
		setBusy( true );
		mergeTicket( selected.id, target.id )
			.then( () => {
				onToast( __( 'Tickets merged.', 'deskovi' ) );
				setMergeOpen( false );
				loadTickets();
				openTicket( target.id );
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	const onLinkOrder = () => {
		if ( ! selected ) {
			return;
		}
		const parsed = linkOrderId.trim()
			? parseInt( linkOrderId.trim(), 10 )
			: null;
		if ( linkOrderId.trim() && ( ! parsed || Number.isNaN( parsed ) ) ) {
			onToast( __( 'Enter a valid order ID.', 'deskovi' ), 'danger' );
			return;
		}
		setOrderLoading( true );
		linkTicketOrder( selected.id, parsed )
			.then( ( res ) => {
				if ( res.ticket ) {
					setSelected( res.ticket );
				}
				setOrderContext( res.order || null );
				setLinkOrderId( res.order_id ? String( res.order_id ) : '' );
				setOrderLoading( false );
				onToast(
					res.linked
						? __( 'Order linked.', 'deskovi' )
						: __( 'Order unlinked.', 'deskovi' )
				);
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setOrderLoading( false );
			} );
	};

	const onUnlinkOrder = () => {
		if ( ! selected ) {
			return;
		}
		setOrderLoading( true );
		linkTicketOrder( selected.id, null )
			.then( ( res ) => {
				if ( res.ticket ) {
					setSelected( res.ticket );
				}
				setOrderContext( null );
				setLinkOrderId( '' );
				setOrderLoading( false );
				onToast( __( 'Order unlinked.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setOrderLoading( false );
			} );
	};

	const onRefund = () => {
		if ( ! selected ) {
			return;
		}
		const trimmed = refundAmount.trim();
		const amount = trimmed ? parseFloat( trimmed ) : null;
		if ( trimmed && ( amount === null || Number.isNaN( amount ) || amount <= 0 ) ) {
			onToast( __( 'Enter a valid refund amount, or leave it blank for the full remaining amount.', 'deskovi' ), 'danger' );
			return;
		}
		setOrderLoading( true );
		refundOrder( selected.id, amount, refundReason )
			.then( ( ticket ) => {
				setSelected( ticket );
				setRefundAmount( '' );
				setRefundReason( '' );
				setOrderLoading( false );
				onToast( __( 'Refund issued.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setOrderLoading( false );
			} );
	};

	const onResendInvoice = () => {
		if ( ! selected ) {
			return;
		}
		setOrderLoading( true );
		resendOrderInvoice( selected.id )
			.then( ( ticket ) => {
				setSelected( ticket );
				setOrderLoading( false );
				onToast( __( 'Invoice email resent.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setOrderLoading( false );
			} );
	};

	const onCreate = () => {
		setBusy( true );
		createTicket( {
			subject,
			body,
			category,
			order_id: orderId ? parseInt( orderId, 10 ) : undefined,
		} )
			.then( ( ticket ) => {
				onToast( __( 'Ticket created.', 'deskovi' ) );
				setSubject( '' );
				setBody( '' );
				setOrderId( '' );
				setShowCreate( false );
				setBusy( false );
				loadTickets();
				openTicket( ticket.id );
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	/**
	 * Validate and stage files for upload. Rejects files that exceed the
	 * server-side size limit or have a disallowed extension, reporting each
	 * rejection via onToast so the user knows immediately.
	 */
	const addFiles = ( files: FileList | null ) => {
		if ( ! files ) {
			return;
		}
		const valid: File[] = [];
		Array.from( files ).forEach( ( file ) => {
			const ext = file.name.split( '.' ).pop()?.toLowerCase() ?? '';
			if ( file.size > MAX_ATTACHMENT_BYTES ) {
				onToast(
					`${ file.name } ${ __( 'is too large (max 5 MB).', 'deskovi' ) }`,
					'danger'
				);
				return;
			}
			if ( ! ALLOWED_EXTENSIONS.includes( ext ) ) {
				onToast(
					`${ file.name } ${ __(
						'is not an allowed type (jpg, jpeg, png, gif, webp, pdf, txt).',
						'deskovi'
					) }`,
					'danger'
				);
				return;
			}
			valid.push( file );
		} );
		if ( valid.length > 0 ) {
			setPendingFiles( ( prev ) => [ ...prev, ...valid ] );
		}
	};

	const removeFile = ( index: number ) => {
		setPendingFiles( ( prev ) => prev.filter( ( _, i ) => i !== index ) );
	};

	const onReply = () => {
		if ( ! selected ) {
			return;
		}
		const ticketId = selected.id;
		const filesToUpload = [ ...pendingFiles ];
		setBusy( true );
		replyTicket( ticketId, { body: replyBody, internal: replyInternal } )
			.then( async ( ticket ) => {
				setReplyBody( '' );
				setReplyInternal( false );
				setPendingFiles( [] );
				setBusy( false );
				onToast( __( 'Reply sent.', 'deskovi' ) );

				if ( filesToUpload.length > 0 ) {
					// Find the newly created message (last in the list) to attach files to it.
					const newMessageId =
						ticket.messages[ ticket.messages.length - 1 ]?.id;
					setUploadingFiles( true );
					for ( const file of filesToUpload ) {
						try {
							await uploadTicketAttachment(
								ticketId,
								file,
								newMessageId
							);
						} catch ( err: unknown ) {
							// Report per-file failure but continue uploading remaining files.
							onToast( apiErrorMessage( err ), 'danger' );
						}
					}
					setUploadingFiles( false );
					// Re-fetch to surface the newly attached files in the thread.
					try {
						const refreshed = await fetchTicket( ticketId );
						setSelected( refreshed );
					} catch ( err: unknown ) {
						onToast( apiErrorMessage( err ), 'danger' );
					}
				} else {
					setSelected( ticket );
				}

				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	const onAssign = ( agentId: number | null ) => {
		if ( ! selected ) {
			return;
		}
		setBusy( true );
		assignTicket( selected.id, agentId )
			.then( ( ticket ) => {
				setSelected( ticket );
				setBusy( false );
				onToast( __( 'Assignment updated.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	const onStatus = ( status: string ) => {
		if ( ! selected ) {
			return;
		}
		setBusy( true );
		updateTicketStatus( selected.id, status )
			.then( ( ticket ) => {
				setSelected( ticket );
				setBusy( false );
				onToast( __( 'Status updated.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	const onPriority = ( priority: string ) => {
		if ( ! selected ) {
			return;
		}
		setBusy( true );
		updateTicketPriority( selected.id, priority )
			.then( ( ticket ) => {
				setSelected( ticket );
				setBusy( false );
				onToast( __( 'Priority updated.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => {
				onToast( apiErrorMessage( err ), 'danger' );
				setBusy( false );
			} );
	};

	const toggleSelected = ( id: string ) => {
		setSelectedIds( ( prev ) =>
			prev.includes( id ) ? prev.filter( ( x ) => x !== id ) : [ ...prev, id ]
		);
	};

	const onBulkSetStatus = ( status: string ) => {
		if ( ! status ) {
			return;
		}
		bulkSetTicketStatus( selectedIds, status )
			.then( () => {
				onToast( __( 'Status updated for selected tickets.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
	};

	const onBulkDelete = () => {
		// eslint-disable-next-line no-alert
		if (
			! window.confirm(
				sprintf(
					/* translators: %d: number of tickets to delete */
					__( "Delete %d ticket(s)? This can't be undone.", 'deskovi' ),
					selectedIds.length
				)
			)
		) {
			return;
		}
		bulkDeleteTickets( selectedIds )
			.then( () => {
				onToast( __( 'Selected tickets deleted.', 'deskovi' ) );
				loadTickets();
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
	};

	const runBulkAction = async ( action: BulkActionRegistration ) => {
		try {
			await action.run( {
				selectedIds,
				tickets: tickets.filter( ( t ) => selectedIds.includes( t.id ) ),
				onToast,
				reload: loadTickets,
				clearSelection: () => setSelectedIds( [] ),
				ctx: adminContext,
			} );
		} catch ( err: unknown ) {
			onToast( apiErrorMessage( err ), 'danger' );
		}
	};

	// Context handed to add-on slots on the open ticket's detail card.
	const detailContext: TicketDetailContext | null = selected
		? {
				ticket: selected,
				order: orderContext,
				currentUser: {
					id: currentUserId,
					name: currentUserName,
					canManageOrders,
				},
				busy,
				onToast,
				reload: loadTickets,
				refreshTicket: () => openTicket( selected.id ),
				replyBody,
				setReplyBody,
				replyInternal,
				replyFiles: pendingFiles.length,
		  }
		: null;

	if ( loading && tickets.length === 0 ) {
		return <SkeletonPanel />;
	}

	return (
		<div className="itsdesk-admin__panel-inner">
			<div className="itsdesk-admin__row">
				<div>
					<h2>{ __( 'Tickets', 'deskovi' ) }</h2>
					<p className="itsdesk-admin__muted">
						{ __(
							'Tickets are created, replied to, and stored locally in your WordPress database.',
							'deskovi'
						) }
					</p>
				</div>
				<div className="itsdesk-admin__spacer" />
				<button
					type="button"
					className="itsdesk-btn itsdesk-btn--secondary"
					onClick={ loadTickets }
					disabled={ busy }
				>
					{ __( 'Refresh', 'deskovi' ) }
				</button>
				<button
					type="button"
					className="itsdesk-btn itsdesk-btn--primary"
					onClick={ () => {
						setShowCreate( true );
						setSelectedId( null );
						setSelected( null );
					} }
				>
					{ __( 'New ticket', 'deskovi' ) }
				</button>
			</div>

			<div className="itsdesk-admin__actions" style={ { marginTop: 12 } }>
				<div className="itsdesk-field" style={ { flex: 1, minWidth: 220, margin: 0 } }>
					<input
						type="search"
						className="itsdesk-input"
						aria-label={ __( 'Search tickets', 'deskovi' ) }
						placeholder={ __( 'Search subject, name, or email…', 'deskovi' ) }
						value={ searchInput }
						onChange={ ( e ) =>
							setSearchInput( ( e.target as HTMLInputElement ).value )
						}
					/>
				</div>
				<a
					className="itsdesk-btn itsdesk-btn--secondary"
					href={ ticketsExportUrl( filters ) }
					target="_blank"
					rel="noreferrer"
				>
					{ __( 'Export CSV', 'deskovi' ) }
				</a>
			</div>

			<div className="itsdesk-admin__actions">
				{ (
					[
						[ 'all', __( 'All', 'deskovi' ) ],
						[ 'unassigned', __( 'Unassigned', 'deskovi' ) ],
						[ 'mine', __( 'Assigned to me', 'deskovi' ) ],
					] as Array< [ AssigneeFilter, string ] >
				).map( ( [ value, label ] ) => (
					<button
						key={ value }
						type="button"
						className={
							'itsdesk-btn' +
							( assigneeFilter === value
								? ' itsdesk-btn--primary'
								: ' itsdesk-btn--secondary' )
						}
						onClick={ () => setAssigneeFilter( value ) }
					>
						{ label }
					</button>
				) ) }
			</div>

			<div className="itsdesk-filters">
				<select className="itsdesk-select" aria-label={ __( 'Status', 'deskovi' ) } value={ statusFilter } onChange={ ( e ) => setStatusFilter( ( e.target as HTMLSelectElement ).value ) }>
					<option value="">{ __( 'Any status', 'deskovi' ) }</option>
					<option value="active">{ __( 'Open or pending', 'deskovi' ) }</option>
					<option value="open">{ __( 'Open', 'deskovi' ) }</option>
					<option value="pending">{ __( 'Pending', 'deskovi' ) }</option>
					<option value="resolved">{ __( 'Resolved', 'deskovi' ) }</option>
					<option value="closed">{ __( 'Closed', 'deskovi' ) }</option>
				</select>
				<select className="itsdesk-select" aria-label={ __( 'Priority', 'deskovi' ) } value={ priorityFilter } onChange={ ( e ) => setPriorityFilter( ( e.target as HTMLSelectElement ).value ) }>
					<option value="">{ __( 'Any priority', 'deskovi' ) }</option>
					<option value="urgent">{ __( 'Urgent', 'deskovi' ) }</option>
					<option value="high">{ __( 'High', 'deskovi' ) }</option>
					<option value="normal">{ __( 'Normal', 'deskovi' ) }</option>
					<option value="low">{ __( 'Low', 'deskovi' ) }</option>
				</select>
				<select className="itsdesk-select" aria-label={ __( 'Category', 'deskovi' ) } value={ categoryFilter } onChange={ ( e ) => setCategoryFilter( ( e.target as HTMLSelectElement ).value ) }>
					<option value="">{ __( 'Any category', 'deskovi' ) }</option>
					{ categories.map( ( c ) => (
						<option key={ c.id } value={ c.id }>{ c.label }</option>
					) ) }
				</select>
				<Slot name="ticket.list.filters" context={ { extra, setExtra } } />
				{ hasFilters && (
					<button type="button" className="itsdesk-link" onClick={ clearFilters }>{ __( 'Clear filters', 'deskovi' ) }</button>
				) }
			</div>

			<div className="itsdesk-views">
				{ views.map( ( view ) => (
					<span className="itsdesk-views__chip" key={ view.id }>
						<button type="button" onClick={ () => applyView( view ) }>{ view.name }</button>
						<button type="button" className="itsdesk-views__x" aria-label={ sprintf( /* translators: %s: view name */ __( 'Delete the view %s', 'deskovi' ), view.name ) } onClick={ () => onDeleteView( view.id ) }>×</button>
					</span>
				) ) }
				{ viewName === null ? (
					<button type="button" className="itsdesk-link" disabled={ ! hasFilters } title={ hasFilters ? undefined : __( 'Choose a filter first', 'deskovi' ) } onClick={ () => setViewName( '' ) }>{ __( 'Save this view', 'deskovi' ) }</button>
				) : (
					<span className="itsdesk-views__new">
						<input className="itsdesk-input" type="text" maxLength={ 40 } autoFocus placeholder={ __( 'Name, for example "Urgent refunds"', 'deskovi' ) } value={ viewName } onChange={ ( e ) => setViewName( ( e.target as HTMLInputElement ).value ) } onKeyDown={ ( e ) => { if ( e.key === 'Enter' ) { onSaveView(); } } } />
						<button type="button" className="itsdesk-btn itsdesk-btn--primary" disabled={ viewName.trim() === '' } onClick={ onSaveView }>{ __( 'Save', 'deskovi' ) }</button>
						<button type="button" className="itsdesk-btn itsdesk-btn--ghost" onClick={ () => setViewName( null ) }>{ __( 'Cancel', 'deskovi' ) }</button>
					</span>
				) }
			</div>

			<p className="itsdesk-admin__muted" style={ { marginTop: 8 } }>
				{ search
					? sprintf(
							/* translators: 1: result count, 2: search query */
							__( '%1$d result(s) for "%2$s"', 'deskovi' ),
							totalTickets,
							search
					  )
					: sprintf(
							/* translators: %d: total ticket count */
							__( '%d ticket(s) found', 'deskovi' ),
							totalTickets
					  ) }
			</p>

			<div className="itsdesk-tickets">
				<aside className="itsdesk-tickets__list">
					{ tickets.length > 0 && (
						<label className="itsdesk-checkline" style={ { marginBottom: 8 } }>
							<input
								type="checkbox"
								checked={
									tickets.length > 0 && selectedIds.length === tickets.length
								}
								onChange={ () =>
									setSelectedIds(
										selectedIds.length === tickets.length
											? []
											: tickets.map( ( t ) => t.id )
									)
								}
							/>
							<span>{ __( 'Select all', 'deskovi' ) }</span>
						</label>
					) }

					{ selectedIds.length > 0 && (
						<div className="itsdesk-bulk-bar">
							<span>
								{ sprintf(
									/* translators: %d: number of selected tickets */
									__( '%d selected', 'deskovi' ),
									selectedIds.length
								) }
							</span>
							<select
								className="itsdesk-select"
								value=""
								onChange={ ( e ) =>
									onBulkSetStatus( ( e.target as HTMLSelectElement ).value )
								}
							>
								<option value="">{ __( 'Set status…', 'deskovi' ) }</option>
								<option value="open">{ __( 'Open', 'deskovi' ) }</option>
								<option value="pending">{ __( 'Pending', 'deskovi' ) }</option>
								<option value="resolved">{ __( 'Resolved', 'deskovi' ) }</option>
								<option value="closed">{ __( 'Closed', 'deskovi' ) }</option>
							</select>
							<button
								type="button"
								className="itsdesk-btn itsdesk-btn--danger"
								onClick={ onBulkDelete }
							>
								{ __( 'Delete', 'deskovi' ) }
							</button>
							{ getBulkActions().map( ( action ) => (
								<button
									key={ action.id }
									type="button"
									className={
										'itsdesk-btn itsdesk-btn--' +
										( action.tone === 'danger' ? 'danger' : 'secondary' )
									}
									onClick={ () => runBulkAction( action ) }
								>
									{ action.label }
								</button>
							) ) }
						</div>
					) }

					{ loading && tickets.length > 0 && (
						<p className="itsdesk-admin__muted">{ __( 'Loading…', 'deskovi' ) }</p>
					) }
					{ tickets.length === 0 ? (
						<p className="itsdesk-admin__muted">
							{ hasFilters
								? __( 'No tickets match this search/filter.', 'deskovi' )
								: __( 'No tickets yet. Create one to test the bridge.', 'deskovi' ) }
						</p>
					) : (
						tickets.map( ( t ) => (
							<div
								key={ t.id }
								className={
									'itsdesk-ticket-row' +
									( selectedId === t.id ? ' is-active' : '' )
								}
							>
								<input
									type="checkbox"
									aria-label={ sprintf( /* translators: %s: ticket subject */ __( 'Select ticket: %s', 'deskovi' ), t.subject ) }
									checked={ selectedIds.includes( t.id ) }
									onClick={ ( e ) => e.stopPropagation() }
									onChange={ () => toggleSelected( t.id ) }
								/>
								<div
									className="itsdesk-ticket-row__content"
									role="button"
									tabIndex={ 0 }
									aria-pressed={ selectedId === t.id }
									onKeyDown={ ( e ) => {
										if ( e.key === 'Enter' || e.key === ' ' ) {
											e.preventDefault();
											openTicket( t.id );
										}
									}}
									onClick={ () => openTicket( t.id ) }
								>
									<div className="itsdesk-ticket-row__top">
										<strong>{ t.subject }</strong>
										<span
											className={
												'itsdesk-badge itsdesk-badge--' +
												statusTone( t.status )
											}
										>
											<span className="itsdesk-badge__dot" />
											{ labelStatus( t.status ) }
										</span>
										{ t.priority && t.priority !== 'normal' && (
											<span
												className={
													'itsdesk-badge itsdesk-badge--' +
													priorityTone( t.priority )
												}
											>
												{ labelPriority( t.priority ) }
											</span>
										) }
									</div>
									<div className="itsdesk-ticket-row__meta">
										<span>{ t.customer_name || t.customer_email || '—' }</span>
										<span className="itsdesk-badge itsdesk-badge--neutral">
											{ t.assigned_agent_name ||
												__( 'Unassigned', 'deskovi' ) }
										</span>
										<Slot
											name="ticket.list.rowExtra"
											context={ { ticket: t, isOpen: selectedId === t.id } }
										/>
									</div>
								</div>
							</div>
						) )
					) }
					{ totalPages > 1 && (
						<div className="itsdesk-pagination">
							<button
								type="button"
								className="itsdesk-btn itsdesk-btn--secondary"
								disabled={ page <= 1 || loading }
								onClick={ () => setPage( ( p ) => Math.max( 1, p - 1 ) ) }
							>
								{ __( 'Prev', 'deskovi' ) }
							</button>
							<span>
								{ sprintf(
									/* translators: 1: current page, 2: total pages */
									__( 'Page %1$d of %2$d', 'deskovi' ),
									page,
									totalPages
								) }
							</span>
							<button
								type="button"
								className="itsdesk-btn itsdesk-btn--secondary"
								disabled={ page >= totalPages || loading }
								onClick={ () => setPage( ( p ) => Math.min( totalPages, p + 1 ) ) }
							>
								{ __( 'Next', 'deskovi' ) }
							</button>
						</div>
					) }
				</aside>

				<section className="itsdesk-tickets__detail">
					{ showCreate && (
						<div className="itsdesk-card">
							<div className="itsdesk-card__head">
								<h3>{ __( 'Create ticket', 'deskovi' ) }</h3>
							</div>
							<div className="itsdesk-field">
								<label htmlFor="itsdesk-tkt-subject">
									{ __( 'Subject', 'deskovi' ) }
								</label>
								<input
									id="itsdesk-tkt-subject"
									className="itsdesk-input"
									value={ subject }
									onChange={ ( e ) =>
										setSubject( ( e.target as HTMLInputElement ).value )
									}
								/>
							</div>
							<div className="itsdesk-field">
								<label htmlFor="itsdesk-tkt-category">
									{ __( 'Category', 'deskovi' ) }
								</label>
								<select
									id="itsdesk-tkt-category"
									className="itsdesk-select"
									value={ category }
									onChange={ ( e ) =>
										setCategory( ( e.target as HTMLSelectElement ).value )
									}
								>
									{ categories.filter( ( c ) => ! c.hidden ).map( ( c ) => (
										<option key={ c.id } value={ c.id }>
											{ c.label }
										</option>
									) ) }
								</select>
							</div>
							<div className="itsdesk-field">
								<label htmlFor="itsdesk-tkt-order">
									{ __( 'Order ID (optional)', 'deskovi' ) }
								</label>
								<input
									id="itsdesk-tkt-order"
									className="itsdesk-input"
									value={ orderId }
									onChange={ ( e ) =>
										setOrderId( ( e.target as HTMLInputElement ).value )
									}
									placeholder="1234"
								/>
							</div>
							<div className="itsdesk-field">
								<label htmlFor="itsdesk-tkt-body">
									{ __( 'Message', 'deskovi' ) }
								</label>
								<textarea
									id="itsdesk-tkt-body"
									className="itsdesk-textarea"
									rows={ 5 }
									value={ body }
									onChange={ ( e ) =>
										setBody( ( e.target as HTMLTextAreaElement ).value )
									}
								/>
							</div>
							<div className="itsdesk-admin__actions">
								<button
									type="button"
									className="itsdesk-btn itsdesk-btn--primary"
									disabled={ busy || ! subject || ! body }
									onClick={ onCreate }
								>
									{ busy
										? __( 'Creating…', 'deskovi' )
										: __( 'Create ticket', 'deskovi' ) }
								</button>
								<button
									type="button"
									className="itsdesk-btn itsdesk-btn--ghost"
									onClick={ () => setShowCreate( false ) }
								>
									{ __( 'Cancel', 'deskovi' ) }
								</button>
							</div>
						</div>
					) }

					{ ! showCreate && ! selected && (
						<div className="itsdesk-tickets__empty">
							<p className="itsdesk-admin__muted">
								{ __(
									'Select a ticket or create a new one to exercise the bridge.',
									'deskovi'
								) }
							</p>
						</div>
					) }

					{ ! showCreate && selected && (
						<div className="itsdesk-card">
							<div className="itsdesk-card__head">
								<h3 className="itsdesk-card__title">{ selected.subject }</h3>
								<span
									className={
										'itsdesk-badge itsdesk-badge--' +
										statusTone( selected.status )
									}
								>
									<span className="itsdesk-badge__dot" />
									{ labelStatus( selected.status ) }
								</span>
							</div>
							<p className="itsdesk-admin__muted">
								{ selected.customer_name } · { selected.customer_email }
								{ selected.order_id
									? ` · Order #${ selected.order_id }`
									: '' }
								{ ' · ' }
								{ labelStatus( selected.category ) }
							</p>
							{ detailContext && (
								<Slot name="ticket.detail.header" context={ detailContext } />
							) }

							<div className="itsdesk-card" style={ { marginTop: 14 } }>
								<div className="itsdesk-card__head">
									<h3>{ __( 'Order context', 'deskovi' ) }</h3>
									{ orderContext && (
										<span
											className={
												'itsdesk-badge itsdesk-badge--' +
												statusTone( orderContext.status )
											}
										>
											<span className="itsdesk-badge__dot" />
											{ labelStatus( orderContext.status ) }
										</span>
									) }
								</div>

								{ orderContext ? (
									<>
										<p className="itsdesk-admin__muted">
											{ __( 'Order', 'deskovi' ) } #
											{ orderContext.number }
											{ ' · ' }
											{ orderContext.currency }{ ' ' }
											{ orderContext.total }
											{ orderContext.payment_method_title
												? ` · ${ orderContext.payment_method_title }`
												: '' }
										</p>
										{ orderContext.shipping_method ? (
											<p className="itsdesk-admin__muted">
												{ __( 'Shipping', 'deskovi' ) }:{ ' ' }
												{ orderContext.shipping_method }
											</p>
										) : null }
										{ orderContext.items?.length > 0 && (
											<ul style={ { margin: '8px 0', paddingLeft: 18 } }>
												{ orderContext.items.map( ( item, idx ) => (
													<li key={ idx }>
														{ item.name } × { item.quantity }
														{ item.sku ? ` (${ item.sku })` : '' }
													</li>
												) ) }
											</ul>
										) }
										{ orderContext.billing && (
											<p className="itsdesk-admin__muted">
												{ __( 'Billing', 'deskovi' ) }:{ ' ' }
												{ [
													orderContext.billing.first_name,
													orderContext.billing.last_name,
													orderContext.billing.city,
													orderContext.billing.country,
												]
													.filter( Boolean )
													.join( ', ' ) }
											</p>
										) }
										{ orderContext.phone && (
											<p className="itsdesk-admin__muted">
												{ __( 'Phone', 'deskovi' ) }:{ ' ' }
												{ orderContext.phone }
											</p>
										) }
										{ ! orderContext.billing && ! orderContext.phone && (
											<p className="itsdesk-admin__muted">
												{ __(
													'Address/phone hidden by privacy settings.',
													'deskovi'
												) }
											</p>
										) }
										{ orderContext.timeline &&
											orderContext.timeline.length > 0 && (
												<>
													<button
														type="button"
														className="itsdesk-btn itsdesk-btn--ghost"
														onClick={ () =>
															setShowTimeline( ( v ) => ! v )
														}
													>
														{ showTimeline
															? __( 'Hide timeline', 'deskovi' )
															: __( 'Show timeline', 'deskovi' ) }
													</button>
													{ showTimeline && (
														<div className="itsdesk-thread">
															{ orderContext.timeline.map(
																( entry, idx ) => (
																	<div
																		key={ idx }
																		className="itsdesk-bubble"
																	>
																		<div className="itsdesk-bubble__meta">
																			<strong>
																				{ labelStatus(
																					entry.type
																				) }
																			</strong>
																			<span className="itsdesk-bubble__time">
																				{ formatWhen(
																					entry.at
																				) }
																			</span>
																		</div>
																		<p>{ entry.message }</p>
																	</div>
																)
															) }
														</div>
													) }
												</>
											) }
										{ detailContext && (
											<Slot name="ticket.detail.order" context={ detailContext } />
										) }
										{ canManageOrders && (
											<div className="itsdesk-card" style={ { marginTop: 14 } }>
												<div className="itsdesk-card__head">
													<h3>{ __( 'Refund', 'deskovi' ) }</h3>
												</div>
												<div className="itsdesk-field">
													<label htmlFor="itsdesk-refund-amount">
														{ __( 'Amount (leave blank for full remaining amount)', 'deskovi' ) }
													</label>
													<input
														id="itsdesk-refund-amount"
														className="itsdesk-input"
														value={ refundAmount }
														disabled={ orderLoading || busy }
														onChange={ ( e ) =>
															setRefundAmount( ( e.target as HTMLInputElement ).value )
														}
														placeholder="0.00"
													/>
												</div>
												<div className="itsdesk-field">
													<label htmlFor="itsdesk-refund-reason">
														{ __( 'Reason (optional)', 'deskovi' ) }
													</label>
													<input
														id="itsdesk-refund-reason"
														className="itsdesk-input"
														value={ refundReason }
														disabled={ orderLoading || busy }
														onChange={ ( e ) =>
															setRefundReason( ( e.target as HTMLInputElement ).value )
														}
													/>
												</div>
												<div className="itsdesk-admin__actions">
													<button
														type="button"
														className="itsdesk-btn itsdesk-btn--danger"
														disabled={ orderLoading || busy }
														onClick={ onRefund }
													>
														{ orderLoading
															? __( 'Processing…', 'deskovi' )
															: __( 'Issue refund', 'deskovi' ) }
													</button>
													<button
														type="button"
														className="itsdesk-btn itsdesk-btn--secondary"
														disabled={ orderLoading || busy }
														onClick={ onResendInvoice }
													>
														{ __( 'Resend invoice', 'deskovi' ) }
													</button>
												</div>
											</div>
										) }

										<div className="itsdesk-admin__actions">
											<button
												type="button"
												className="itsdesk-btn itsdesk-btn--secondary"
												disabled={ orderLoading || busy }
												onClick={ onUnlinkOrder }
											>
												{ __( 'Unlink order', 'deskovi' ) }
											</button>
										</div>
									</>
								) : (
									<>
										<p className="itsdesk-admin__muted">
											{ __(
												'No order linked. Enter a WooCommerce order ID to attach context.',
												'deskovi'
											) }
										</p>
										<div className="itsdesk-inline-form">
										<div className="itsdesk-field">
											<label htmlFor="itsdesk-link-order">
												{ __( 'Order ID', 'deskovi' ) }
											</label>
											<input
												id="itsdesk-link-order"
												className="itsdesk-input"
												value={ linkOrderId }
												onChange={ ( e ) =>
													setLinkOrderId(
														( e.target as HTMLInputElement ).value
													)
												}
												placeholder="1234"
											/>
										</div>
										<button
												type="button"
												className="itsdesk-btn itsdesk-btn--primary"
												disabled={
													orderLoading || busy || ! linkOrderId.trim()
												}
												onClick={ onLinkOrder }
											>
												{ orderLoading
													? __( 'Linking…', 'deskovi' )
													: __( 'Link order', 'deskovi' ) }
											</button>
										</div>
									</>
								) }
							</div>

							<div className="itsdesk-meta-bar">
							<div className="itsdesk-field">
								<label htmlFor="itsdesk-tkt-assignee">
									{ __( 'Assigned to', 'deskovi' ) }
								</label>
								<select
									id="itsdesk-tkt-assignee"
									className="itsdesk-select"
									value={ selected.assigned_agent_id ?? '' }
									disabled={ busy }
									onChange={ ( e ) => {
										const value = ( e.target as HTMLSelectElement ).value;
										onAssign( value ? parseInt( value, 10 ) : null );
									} }
								>
									<option value="">
										{ __( 'Unassigned', 'deskovi' ) }
									</option>
									{ agents.map( ( a ) => (
										<option key={ a.id } value={ a.id }>
											{ a.name }
										</option>
									) ) }
								</select>
							</div>

							<div className="itsdesk-field">
								<label htmlFor="itsdesk-tkt-priority">
									{ __( 'Priority', 'deskovi' ) }
								</label>
								<select
									id="itsdesk-tkt-priority"
									className="itsdesk-select"
									value={ selected.priority ?? 'normal' }
									disabled={ busy }
									onChange={ ( e ) =>
										onPriority( ( e.target as HTMLSelectElement ).value )
									}
								>
									<option value="low">{ __( 'Low', 'deskovi' ) }</option>
									<option value="normal">{ __( 'Normal', 'deskovi' ) }</option>
									<option value="high">{ __( 'High', 'deskovi' ) }</option>
									<option value="urgent">{ __( 'Urgent', 'deskovi' ) }</option>
								</select>
							</div>
							</div>

							<div className="itsdesk-admin__actions itsdesk-segmented" role="group" aria-label={ __( 'Status', 'deskovi' ) }>
								{ [ 'open', 'pending', 'resolved', 'closed' ].map(
									( s ) => (
										<button
											key={ s }
											type="button"
											className={
												'itsdesk-btn' +
												( selected.status === s
													? ' itsdesk-btn--primary'
													: ' itsdesk-btn--secondary' )
											}
											disabled={ busy || selected.status === s }
											onClick={ () => onStatus( s ) }
										>
											{ labelStatus( s ) }
										</button>
									)
								) }
							</div>

							<div className="itsdesk-merge">
								<button type="button" className="itsdesk-link" aria-expanded={ mergeOpen } onClick={ () => setMergeOpen( ( v ) => ! v ) }>
									{ __( 'Merge into another ticket…', 'deskovi' ) }
								</button>
								{ mergeOpen && (
									<div className="itsdesk-merge__panel">
										<label htmlFor="itsdesk-merge-search">{ __( 'Find the ticket this one belongs to', 'deskovi' ) }</label>
										<input id="itsdesk-merge-search" className="itsdesk-input" type="search" value={ mergeSearch } placeholder={ selected.customer_email } onChange={ ( e ) => setMergeSearch( ( e.target as HTMLInputElement ).value ) } />
										{ mergeResults.length === 0 ? (
											<p className="itsdesk-admin__muted">{ __( 'No other tickets found. Try a subject, a name or an email.', 'deskovi' ) }</p>
										) : (
											<ul className="itsdesk-list">
												{ mergeResults.map( ( t ) => (
													<li key={ t.id }>
														<button type="button" disabled={ busy } onClick={ () => onMerge( t ) }>
															<span className="itsdesk-list__main">
																<strong>{ t.subject }</strong>
																<span>{ ( t.customer_name || t.customer_email ) + ' · ' + labelStatus( t.status ) }</span>
															</span>
															<span className="itsdesk-link">{ __( 'Merge into this', 'deskovi' ) }</span>
														</button>
													</li>
												) ) }
											</ul>
										) }
									</div>
								) }
							</div>

							<FormAnswers answers={ selected.form_answers } />

							{ detailContext && (
								<Slot name="ticket.detail.meta" context={ detailContext } />
							) }

							<div className="itsdesk-thread">
								{ selected.messages.map( ( m, index ) => (
									<div
										key={ m.id }
										className={
											'itsdesk-bubble itsdesk-bubble--' +
											m.author +
											( m.internal ? ' is-internal' : '' )
										}
									>
										<div className="itsdesk-bubble__meta">
											<strong>{ labelStatus( m.author ) }</strong>
											{ m.internal && (
												<span>
													{ __( 'internal', 'deskovi' ) }
												</span>
											) }
											<span className="itsdesk-bubble__time">
												{ formatWhen( m.created_at ) }
											</span>
										</div>
										<p>{ m.body }</p>
										{ index > 0 && m.author !== 'system' && (
											<div className="itsdesk-split">
												<button
													type="button"
													className="itsdesk-link"
													aria-expanded={ splitMessageId === m.id }
													onClick={ () => {
														setSplitSubject( selected.subject );
														setSplitMessageId( splitMessageId === m.id ? null : m.id );
													} }
												>
													{ __( 'Split into a new ticket from here…', 'deskovi' ) }
												</button>
												{ splitMessageId === m.id && (
													<div className="itsdesk-split__panel">
														<label htmlFor={ 'itsdesk-split-' + m.id }>
															{ __( 'This message and every message after it move to a new ticket. Nobody is emailed. Subject of the new ticket:', 'deskovi' ) }
														</label>
														<input id={ 'itsdesk-split-' + m.id } className="itsdesk-input" type="text" maxLength={ 255 } value={ splitSubject } onChange={ ( e ) => setSplitSubject( ( e.target as HTMLInputElement ).value ) } />
														<button type="button" className="itsdesk-btn itsdesk-btn--primary" disabled={ busy } onClick={ onSplit }>
															{ __( 'Split ticket', 'deskovi' ) }
														</button>
													</div>
												) }
											</div>
										) }
										{ m.attachments && m.attachments.length > 0 && (
											<div className="itsdesk-attachment-list">
												{ m.attachments.map(
													( att: TicketAttachment ) => (
														<a
															key={ att.id }
															className="itsdesk-attachment-chip itsdesk-attachment-chip--link"
															href={ `${ restRoot }itsdesk/v1/attachments/${ att.id }` }
															target="_blank"
															rel="noopener noreferrer"
														>
															{ att.mime_type.startsWith(
																'image/'
															) ? (
																<img
																	className="itsdesk-attachment-thumb"
																	src={ `${ restRoot }itsdesk/v1/attachments/${ att.id }` }
																	alt={ att.filename }
																/>
															) : (
																<IconFileGeneric />
															) }
															<span className="itsdesk-attachment-name">
																{ att.filename }
															</span>
															<span className="itsdesk-attachment-size">
																{ formatBytes( att.size_bytes ) }
															</span>
														</a>
													)
												) }
											</div>
										) }
									</div>
								) ) }
							</div>

							<div className="itsdesk-field" style={ { marginTop: 14 } }>
								<label htmlFor="itsdesk-tkt-reply">
									{ __( 'Reply', 'deskovi' ) }
								</label>
								{ /* Hidden file input — triggered by the attach button below */ }
								<input
									ref={ fileInputRef }
									type="file"
									multiple
									accept="image/jpeg,image/png,image/gif,image/webp,application/pdf,text/plain"
									style={ { display: 'none' } }
									onChange={ ( e ) => {
										addFiles(
											( e.target as HTMLInputElement ).files
										);
										// Reset so selecting the same file again after
										// removing it still triggers onChange.
										( e.target as HTMLInputElement ).value = '';
									} }
								/>
								{ pendingFiles.length > 0 && (
									<div className="itsdesk-attachment-chips">
										{ pendingFiles.map( ( file, idx ) => (
											<span
												key={ idx }
												className="itsdesk-attachment-chip"
											>
												<IconFileGeneric size={ 13 } />
												<span className="itsdesk-attachment-name">
													{ file.name }
												</span>
												<span className="itsdesk-attachment-size">
													{ formatBytes( file.size ) }
												</span>
												<button
													type="button"
													className="itsdesk-attachment-chip__remove"
													onClick={ () => removeFile( idx ) }
													aria-label={ __( 'Remove file', 'deskovi' ) }
												>
													×
												</button>
											</span>
										) ) }
									</div>
								) }
								<textarea
									id="itsdesk-tkt-reply"
									className="itsdesk-textarea"
									rows={ 3 }
									value={ replyBody }
									onChange={ ( e ) =>
										setReplyBody(
											( e.target as HTMLTextAreaElement ).value
										)
									}
								/>
							</div>
							<label className="itsdesk-checkline">
								<input
									type="checkbox"
									checked={ replyInternal }
									onChange={ ( e ) =>
										setReplyInternal(
											( e.target as HTMLInputElement ).checked
										)
									}
								/>
								<span>
									{ __( 'Internal note (not visible to customer)', 'deskovi' ) }
								</span>
							</label>
							<div className="itsdesk-admin__actions">
								<button
									type="button"
									className="itsdesk-btn itsdesk-btn--primary"
									disabled={ busy || uploadingFiles || ! replyBody }
									onClick={ onReply }
								>
									{ uploadingFiles
										? __( 'Uploading files…', 'deskovi' )
										: busy
											? __( 'Sending…', 'deskovi' )
											: __( 'Send reply', 'deskovi' ) }
								</button>
								<button
									type="button"
									className="itsdesk-btn itsdesk-btn--secondary itsdesk-attach-btn"
									disabled={ busy || uploadingFiles }
									onClick={ () => fileInputRef.current?.click() }
									aria-label={ __( 'Attach file', 'deskovi' ) }
								>
									<IconPaperclip size={ 16 } />
									{ __( 'Attach', 'deskovi' ) }
								</button>
								<select
									className="itsdesk-select"
									value=""
									disabled={ busy || uploadingFiles || macros.length === 0 }
									aria-label={ __( 'Insert canned reply', 'deskovi' ) }
									onChange={ ( e ) => {
										const value = ( e.target as HTMLSelectElement ).value;
										onInsertMacro( value );
										( e.target as HTMLSelectElement ).value = '';
									} }
								>
									<option value="">
										{ __( 'Insert canned reply…', 'deskovi' ) }
									</option>
									{ macros.map( ( macro ) => (
										<option key={ macro.id } value={ macro.id }>
											{ macro.title }
										</option>
									) ) }
								</select>
								{ detailContext && (
									<Slot name="ticket.reply.toolbar" context={ detailContext } />
								) }
							</div>
						</div>
					) }
				</section>
			</div>
		</div>
	);
}
