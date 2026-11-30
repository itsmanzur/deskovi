import { useEffect, useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import { apiErrorMessage, fetchCategoryConfig, saveCategoryConfig } from '../api';
import type { CategoryConfig } from '../types';

export type CategoryDraft = {
	disabled: string[];
	custom: Array< { id?: string; label: string } >;
};

export function draftFrom( config: CategoryConfig ): CategoryDraft {
	return {
		disabled: config.builtin.filter( ( c ) => ! c.enabled ).map( ( c ) => c.id ),
		custom: config.custom.map( ( c ) => ( { id: c.id, label: c.label } ) ),
	};
}

type EditorProps = {
	config: CategoryConfig;
	draft: CategoryDraft;
	onChange: ( draft: CategoryDraft ) => void;
	idPrefix: string;
};

/**
 * Which categories customers choose from: built-ins on or off, plus the store's own.
 * Hidden ones stay on older tickets; they only leave the forms.
 */
export function CategoriesEditor( { config, draft, onChange, idPrefix }: EditorProps ) {
	const [ adding, setAdding ] = useState( '' );
	const full = draft.custom.length >= config.max_custom;

	const toggle = ( id: string, on: boolean ) => {
		const disabled = on ? draft.disabled.filter( ( d ) => d !== id ) : [ ...draft.disabled, id ];
		onChange( { ...draft, disabled } );
	};

	const add = () => {
		const label = adding.trim();
		if ( ! label || full ) {
			return;
		}
		onChange( { ...draft, custom: [ ...draft.custom, { label } ] } );
		setAdding( '' );
	};

	return (
		<div className="itsdesk-cats">
			<fieldset className="itsdesk-cats__group">
				<legend>{ __( 'Built in', 'deskovi' ) }</legend>
				{ config.builtin.map( ( c ) => {
					const id = `${ idPrefix }-cat-${ c.id }`;
					return (
						<label key={ c.id } htmlFor={ id } className="itsdesk-cats__check">
							<input
								id={ id }
								type="checkbox"
								checked={ ! draft.disabled.includes( c.id ) }
								onChange={ ( e ) => toggle( c.id, ( e.target as HTMLInputElement ).checked ) }
							/>
							<span>{ c.label }</span>
						</label>
					);
				} ) }
			</fieldset>

			<fieldset className="itsdesk-cats__group">
				<legend>{ __( 'Your own', 'deskovi' ) }</legend>
				{ draft.custom.length === 0 && (
					<p className="itsdesk-admin__muted">{ __( 'None yet.', 'deskovi' ) }</p>
				) }
				{ draft.custom.map( ( c, i ) => (
					<div key={ c.id || `new-${ i }` } className="itsdesk-cats__row">
						<input
							className="itsdesk-input"
							aria-label={ __( 'Category name', 'deskovi' ) }
							maxLength={ 40 }
							value={ c.label }
							onChange={ ( e ) => {
								const custom = draft.custom.slice();
								custom[ i ] = { ...c, label: ( e.target as HTMLInputElement ).value };
								onChange( { ...draft, custom } );
							} }
						/>
						<button
							type="button"
							className="itsdesk-btn itsdesk-btn--ghost"
							onClick={ () => onChange( { ...draft, custom: draft.custom.filter( ( _, j ) => j !== i ) } ) }
						>
							{ __( 'Remove', 'deskovi' ) }
						</button>
					</div>
				) ) }
				<div className="itsdesk-cats__row">
					<input
						id={ `${ idPrefix }-cat-new` }
						className="itsdesk-input"
						aria-label={ __( 'New category name', 'deskovi' ) }
						placeholder={ __( 'For example: Wholesale', 'deskovi' ) }
						maxLength={ 40 }
						value={ adding }
						disabled={ full }
						onChange={ ( e ) => setAdding( ( e.target as HTMLInputElement ).value ) }
						onKeyDown={ ( e ) => {
							if ( e.key === 'Enter' ) {
								e.preventDefault();
								add();
							}
						} }
					/>
					<button type="button" className="itsdesk-btn itsdesk-btn--secondary" disabled={ full || ! adding.trim() } onClick={ add }>
						{ __( 'Add', 'deskovi' ) }
					</button>
				</div>
				{ full && (
					<p className="itsdesk-admin__muted">
						{ sprintf(
							/* translators: %d: maximum number of own categories */
							__( 'You can add up to %d categories of your own.', 'deskovi' ),
							config.max_custom
						) }
					</p>
				) }
			</fieldset>
		</div>
	);
}

type CardProps = {
	onToast: ( message: string, tone?: 'ok' | 'danger' ) => void;
};

/** Self-contained card for the Widget screen: loads, edits and saves the categories. */
export function CategoriesCard( { onToast }: CardProps ) {
	const [ config, setConfig ] = useState< CategoryConfig | null >( null );
	const [ draft, setDraft ] = useState< CategoryDraft | null >( null );
	const [ saving, setSaving ] = useState( false );

	useEffect( () => {
		fetchCategoryConfig()
			.then( ( c ) => {
				setConfig( c );
				setDraft( draftFrom( c ) );
			} )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [] );

	const onSave = () => {
		if ( ! draft ) {
			return;
		}
		setSaving( true );
		saveCategoryConfig( draft )
			.then( ( c ) => {
				setConfig( c );
				setDraft( draftFrom( c ) );
				setSaving( false );
				onToast( __( 'Categories saved.', 'deskovi' ) );
			} )
			.catch( ( err: unknown ) => {
				setSaving( false );
				onToast( apiErrorMessage( err ), 'danger' );
			} );
	};

	return (
		<div className="itsdesk-card" style={ { marginTop: 16 } }>
			<div className="itsdesk-card__head">
				<h3>{ __( 'Ticket categories', 'deskovi' ) }</h3>
			</div>
			<p className="itsdesk-admin__muted">
				{ __(
					'What customers pick from when they open a ticket. Turning one off keeps it on older tickets.',
					'deskovi'
				) }
			</p>
			{ config && draft ? (
				<>
					<CategoriesEditor config={ config } draft={ draft } onChange={ setDraft } idPrefix="widget" />
					<div className="itsdesk-admin__actions">
						<button type="button" className="itsdesk-btn itsdesk-btn--primary" disabled={ saving } onClick={ onSave }>
							{ saving ? __( 'Saving…', 'deskovi' ) : __( 'Save categories', 'deskovi' ) }
						</button>
					</div>
				</>
			) : (
				<p className="itsdesk-admin__muted">{ __( 'Loading…', 'deskovi' ) }</p>
			) }
		</div>
	);
}
