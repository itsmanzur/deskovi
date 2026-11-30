import { useEffect, useState } from '@wordpress/element';
import { __, _n, sprintf } from '@wordpress/i18n';
import {
	apiErrorMessage,
	fetchCategoryConfig,
	saveCategoryConfig,
	saveNotificationSettings,
	saveSetupState,
	saveWidget,
} from '../api';
import { CategoriesEditor, draftFrom } from './Categories';
import type { CategoryDraft } from './Categories';
import { Toggle } from './Toggle';
import type { CategoryConfig, SetupInfo, WidgetSettings } from '../types';

type Props = {
	info: SetupInfo;
	widget: WidgetSettings;
	/** Called after the setup is finished or skipped, to reload the Overview. */
	onClose: () => void;
};

const STEPS = 3;

/**
 * First-run setup on the Overview: the widget, who gets the alerts, and the categories.
 * Nothing is saved until "Finish"; "Skip setup" hides it for good.
 */
export function SetupCard( { info, widget, onClose }: Props ) {
	const [ step, setStep ] = useState( 0 );
	const [ widgetOn, setWidgetOn ] = useState( widget.enabled );
	const [ teamEmail, setTeamEmail ] = useState( '' );
	const [ config, setConfig ] = useState< CategoryConfig | null >( null );
	const [ draft, setDraft ] = useState< CategoryDraft | null >( null );
	const [ busy, setBusy ] = useState( false );
	const [ error, setError ] = useState( '' );

	useEffect( () => {
		fetchCategoryConfig()
			.then( ( c ) => {
				setConfig( c );
				setDraft( draftFrom( c ) );
			} )
			.catch( ( err: unknown ) => setError( apiErrorMessage( err ) ) );
	}, [] );

	const finish = async () => {
		setBusy( true );
		setError( '' );
		try {
			await saveWidget( { enabled: widgetOn } );
			await saveNotificationSettings( { team_email: teamEmail.trim() } );
			if ( draft ) {
				await saveCategoryConfig( draft );
			}
			await saveSetupState( 'done' );
			onClose();
		} catch ( err: unknown ) {
			setError( apiErrorMessage( err ) );
		} finally {
			setBusy( false );
		}
	};

	const skip = async () => {
		setBusy( true );
		setError( '' );
		try {
			await saveSetupState( 'dismissed' );
			onClose();
		} catch ( err: unknown ) {
			setError( apiErrorMessage( err ) );
		} finally {
			setBusy( false );
		}
	};

	const titles = [
		__( 'Let customers reach you', 'deskovi' ),
		__( 'Who gets new ticket emails', 'deskovi' ),
		__( 'What customers can ask about', 'deskovi' ),
	];

	return (
		<section className="itsdesk-card itsdesk-setup" aria-labelledby="itsdesk-setup-title">
			<div className="itsdesk-card__head">
				<div>
					<p className="itsdesk-setup__count">
						{ sprintf(
							/* translators: 1: current step, 2: number of steps */
							__( 'Setup · step %1$d of %2$d', 'deskovi' ),
							step + 1,
							STEPS
						) }
					</p>
					<h3 id="itsdesk-setup-title">{ titles[ step ] }</h3>
				</div>
				<button type="button" className="itsdesk-btn itsdesk-btn--ghost" disabled={ busy } onClick={ skip }>
					{ __( 'Skip setup', 'deskovi' ) }
				</button>
			</div>

			<ol className="itsdesk-setup__dots" aria-hidden="true">
				{ titles.map( ( t, i ) => (
					<li key={ t } className={ i <= step ? 'is-on' : '' } />
				) ) }
			</ol>

			{ error && (
				<p className="itsdesk-setup__error" role="alert">
					{ error }
				</p>
			) }

			{ step === 0 && (
				<div>
					<Toggle
						id="itsdesk-setup-widget"
						checked={ widgetOn }
						label={ __( 'Show the support button on your store', 'deskovi' ) }
						description={ __(
							'A small button in the corner of every page except cart and checkout. Customers can also always reach you from My Account → Support.',
							'deskovi'
						) }
						onChange={ setWidgetOn }
					/>
				</div>
			) }

			{ step === 1 && (
				<div>
					<p className="itsdesk-admin__muted">
						{ sprintf(
							/* translators: %d: number of people who can answer tickets */
							_n(
								'New tickets and replies are emailed to the %d person who can answer tickets.',
								'New tickets and replies are emailed to the %d people who can answer tickets.',
								info.agents,
								'deskovi'
							),
							info.agents
						) }
					</p>
					<div className="itsdesk-field">
						<label htmlFor="itsdesk-setup-team-email">{ __( 'Also send them to (optional)', 'deskovi' ) }</label>
						<input
							id="itsdesk-setup-team-email"
							type="email"
							className="itsdesk-input"
							placeholder="support@example.com"
							value={ teamEmail }
							onChange={ ( e ) => setTeamEmail( ( e.target as HTMLInputElement ).value ) }
						/>
						<p className="itsdesk-admin__muted">
							{ __( 'For example a shared support inbox. You can change this later under Notifications.', 'deskovi' ) }
						</p>
					</div>
				</div>
			) }

			{ step === 2 &&
				( config && draft ? (
					<CategoriesEditor config={ config } draft={ draft } onChange={ setDraft } idPrefix="setup" />
				) : (
					<p className="itsdesk-admin__muted">{ __( 'Loading…', 'deskovi' ) }</p>
				) ) }

			<div className="itsdesk-admin__actions">
				{ step > 0 && (
					<button type="button" className="itsdesk-btn itsdesk-btn--secondary" disabled={ busy } onClick={ () => setStep( step - 1 ) }>
						{ __( 'Back', 'deskovi' ) }
					</button>
				) }
				{ step < STEPS - 1 ? (
					<button type="button" className="itsdesk-btn itsdesk-btn--primary" disabled={ busy } onClick={ () => setStep( step + 1 ) }>
						{ __( 'Next', 'deskovi' ) }
					</button>
				) : (
					<button type="button" className="itsdesk-btn itsdesk-btn--primary" disabled={ busy || ! draft } onClick={ () => void finish() }>
						{ busy ? __( 'Saving…', 'deskovi' ) : __( 'Finish', 'deskovi' ) }
					</button>
				) }
			</div>
		</section>
	);
}
