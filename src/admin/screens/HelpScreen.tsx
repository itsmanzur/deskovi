import { useEffect, useState } from '@wordpress/element';
import { __, _n, sprintf } from '@wordpress/i18n';
import { apiErrorMessage, createHelpPage, fetchHelp, saveHelp } from '../api';
import { SkeletonPanel } from '../components/Skeleton';
import type { HelpData } from '../types';

type Props = {
	onToast: ( message: string, tone?: 'ok' | 'danger' ) => void;
};

export function HelpScreen( { onToast }: Props ) {
	const [ data, setData ] = useState< HelpData | null >( null );
	const [ pageId, setPageId ] = useState( 0 );
	const [ contact, setContact ] = useState( '' );
	const [ busy, setBusy ] = useState< 'save' | 'create' | null >( null );

	const apply = ( next: HelpData ) => {
		setData( next );
		setPageId( next.settings.page_id );
		setContact( next.settings.contact_url );
	};

	useEffect( () => {
		fetchHelp()
			.then( apply )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [] );

	if ( ! data ) {
		return <SkeletonPanel />;
	}

	const save = () => {
		setBusy( 'save' );
		saveHelp( { page_id: pageId, contact_url: contact.trim() } )
			.then( ( next ) => {
				apply( next );
				onToast( __( 'Help center settings saved.', 'deskovi' ) );
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) )
			.finally( () => setBusy( null ) );
	};

	const create = () => {
		setBusy( 'create' );
		createHelpPage()
			.then( ( next ) => {
				apply( next );
				onToast( __( 'The help center page was created and published.', 'deskovi' ) );
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) )
			.finally( () => setBusy( null ) );
	};

	const { counts, page, links } = data;

	return (
		<div className="itsdesk-admin__panel-inner">
			<div className="itsdesk-admin__row">
				<div>
					<h2>{ __( 'Help center', 'deskovi' ) }</h2>
					<p className="itsdesk-admin__muted">
						{ __(
							'Write answers to common questions once, so customers can find them before they open a ticket. Articles are written in the usual WordPress editor and grouped by topic.',
							'deskovi'
						) }
					</p>
				</div>
			</div>

			<div className="itsdesk-card" style={ { marginTop: 16 } }>
				<div className="itsdesk-card__head">
					<h3>{ __( 'Articles', 'deskovi' ) }</h3>
				</div>
				<p>
					{ sprintf(
						/* translators: %d: number of published help articles */
						_n( '%d published article', '%d published articles', counts.published, 'deskovi' ),
						counts.published
					) }
					{ counts.drafts > 0 &&
						' · ' +
							sprintf(
								/* translators: %d: number of draft help articles */
								_n( '%d draft', '%d drafts', counts.drafts, 'deskovi' ),
								counts.drafts
							) }
					{ ' · ' +
						sprintf(
							/* translators: %d: number of help topics */
							_n( '%d topic', '%d topics', counts.topics, 'deskovi' ),
							counts.topics
						) }
				</p>
				<div className="itsdesk-admin__actions" style={ { justifyContent: 'flex-start', marginTop: 8 } }>
					<a className="itsdesk-btn itsdesk-btn--primary" href={ links.new_article }>
						{ __( 'Write an article', 'deskovi' ) }
					</a>
					<a className="itsdesk-btn itsdesk-btn--secondary" href={ links.articles }>
						{ __( 'All articles', 'deskovi' ) }
					</a>
					<a className="itsdesk-btn itsdesk-btn--ghost" href={ links.topics }>
						{ __( 'Topics', 'deskovi' ) }
					</a>
				</div>
			</div>

			<div className="itsdesk-card" style={ { marginTop: 16 } }>
				<div className="itsdesk-card__head">
					<h3>{ __( 'Help center page', 'deskovi' ) }</h3>
				</div>
				<p className="itsdesk-admin__muted">
					{ __(
						'The public page that lists your articles by topic, with a search box. Any page with the “Deskovi help center” block or the [deskovi_help] shortcode works; the “Deskovi help search” block sends its searches here.',
						'deskovi'
					) }
				</p>

				{ page && (
					<p>
						{ page.status === 'publish' ? (
							<a href={ page.url } target="_blank" rel="noreferrer">
								{ page.title || __( '(no title)', 'deskovi' ) }
							</a>
						) : (
							<strong>{ page.title || __( '(no title)', 'deskovi' ) }</strong>
						) }
						{ ' · ' }
						<a href={ page.edit_url }>{ __( 'Edit page', 'deskovi' ) }</a>
						{ page.status !== 'publish' && (
							<span className="itsdesk-admin__muted">
								{ ' · ' + __( 'Not published yet, so customers cannot see it.', 'deskovi' ) }
							</span>
						) }
						{ ! page.has_block && (
							<span className="itsdesk-admin__muted">
								{ ' · ' +
									__(
										'This page does not show the help center yet: add the “Deskovi help center” block to it.',
										'deskovi'
									) }
							</span>
						) }
					</p>
				) }

				{ ! page && data.can_publish_pages && (
					<div className="itsdesk-admin__actions" style={ { justifyContent: 'flex-start' } }>
						<button
							type="button"
							className="itsdesk-btn itsdesk-btn--primary"
							disabled={ busy !== null }
							onClick={ create }
						>
							{ busy === 'create'
								? __( 'Creating…', 'deskovi' )
								: __( 'Create the help center page', 'deskovi' ) }
						</button>
					</div>
				) }

				<div className="itsdesk-field" style={ { marginTop: 14 } }>
					<label htmlFor="itsdesk-help-page">{ __( 'Or choose a page', 'deskovi' ) }</label>
					<select
						id="itsdesk-help-page"
						className="itsdesk-select"
						value={ pageId }
						onChange={ ( e ) => setPageId( Number( ( e.target as HTMLSelectElement ).value ) ) }
					>
						<option value={ 0 }>{ __( '— None —', 'deskovi' ) }</option>
						{ data.pages.map( ( p ) => (
							<option key={ p.id } value={ p.id }>
								{ p.title || sprintf( /* translators: %d: page id */ __( 'Page #%d', 'deskovi' ), p.id ) }
							</option>
						) ) }
					</select>
				</div>

				<div className="itsdesk-field">
					<label htmlFor="itsdesk-help-contact">{ __( '“Contact support” link', 'deskovi' ) }</label>
					<input
						id="itsdesk-help-contact"
						type="url"
						className="itsdesk-input"
						value={ contact }
						placeholder={ data.contact_default || 'https://example.com/contact/' }
						onChange={ ( e ) => setContact( ( e.target as HTMLInputElement ).value ) }
					/>
					<p className="itsdesk-admin__muted">
						{ data.contact_default
							? __(
									'Shown under the help center and every article. Leave empty to use the Support tab in My Account.',
									'deskovi'
							  )
							: __(
									'Shown under the help center and every article. Leave empty to hide it.',
									'deskovi'
							  ) }
					</p>
				</div>

				<div className="itsdesk-admin__actions">
					<button
						type="button"
						className="itsdesk-btn itsdesk-btn--primary"
						disabled={ busy !== null }
						onClick={ save }
					>
						{ busy === 'save' ? __( 'Saving…', 'deskovi' ) : __( 'Save', 'deskovi' ) }
					</button>
				</div>
			</div>
		</div>
	);
}
