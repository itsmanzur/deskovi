import { useEffect, useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import { apiErrorMessage, fetchFormFields, saveFormFields } from '../api';
import type { FormAnswer, FormField, FormFieldConfig, FormFieldType } from '../types';

/** A field while it is edited: dropdown choices as one line each. */
type Draft = {
	key: string;
	id?: string;
	label: string;
	type: FormFieldType;
	choices: string;
	required: boolean;
};

let nextKey = 0;

function toDraft( field: FormField ): Draft {
	nextKey += 1;
	return {
		key: field.id || `new-${ nextKey }`,
		id: field.id,
		label: field.label,
		type: field.type,
		choices: field.options.join( '\n' ),
		required: field.required,
	};
}

function fromDraft( draft: Draft ): FormField {
	return {
		id: draft.id,
		label: draft.label.trim(),
		type: draft.type,
		options:
			draft.type === 'select'
				? draft.choices
						.split( '\n' )
						.map( ( o ) => o.trim() )
						.filter( Boolean )
				: [],
		required: draft.type === 'checkbox' ? false : draft.required,
	};
}

function typeLabel( type: FormFieldType ): string {
	switch ( type ) {
		case 'select':
			return __( 'Dropdown', 'deskovi' );
		case 'checkbox':
			return __( 'Checkbox', 'deskovi' );
		default:
			return __( 'Short text', 'deskovi' );
	}
}

type CardProps = {
	onToast: ( message: string, tone?: 'ok' | 'danger' ) => void;
};

/** Widget screen card: the extra questions customers answer when they open a ticket. */
export function FormFieldsCard( { onToast }: CardProps ) {
	const [ config, setConfig ] = useState< FormFieldConfig | null >( null );
	const [ drafts, setDrafts ] = useState< Draft[] >( [] );
	const [ saving, setSaving ] = useState( false );

	const load = ( c: FormFieldConfig ) => {
		setConfig( c );
		setDrafts( c.fields.map( toDraft ) );
	};

	useEffect( () => {
		fetchFormFields()
			.then( load )
			.catch( ( err: unknown ) => onToast( apiErrorMessage( err ), 'danger' ) );
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [] );

	const update = ( index: number, patch: Partial< Draft > ) => {
		setDrafts( ( list ) => list.map( ( d, i ) => ( i === index ? { ...d, ...patch } : d ) ) );
	};

	const move = ( index: number, by: number ) => {
		setDrafts( ( list ) => {
			const to = index + by;
			if ( to < 0 || to >= list.length ) {
				return list;
			}
			const copy = list.slice();
			[ copy[ index ], copy[ to ] ] = [ copy[ to ], copy[ index ] ];
			return copy;
		} );
	};

	const add = () => {
		setDrafts( ( list ) => [ ...list, toDraft( { label: '', type: 'text', options: [], required: false } ) ] );
	};

	const onSave = () => {
		setSaving( true );
		saveFormFields( drafts.map( fromDraft ) )
			.then( ( c ) => {
				load( c );
				setSaving( false );
				onToast( __( 'Form fields saved.', 'deskovi' ) );
			} )
			.catch( ( err: unknown ) => {
				setSaving( false );
				onToast( apiErrorMessage( err ), 'danger' );
			} );
	};

	const full = !! config && drafts.length >= config.max_fields;

	return (
		<div className="itsdesk-card" style={ { marginTop: 16 } }>
			<div className="itsdesk-card__head">
				<h3>{ __( 'Questions on the ticket form', 'deskovi' ) }</h3>
			</div>
			<p className="itsdesk-admin__muted">
				{ __(
					'Ask for what you always need, such as a phone model or a size. Customers see these on the new ticket form; their answers show at the top of the ticket. Changing a question later does not change answers already given.',
					'deskovi'
				) }
			</p>

			{ ! config && <p className="itsdesk-admin__muted">{ __( 'Loading…', 'deskovi' ) }</p> }

			{ config && (
				<>
					{ drafts.length === 0 && (
						<p className="itsdesk-admin__muted">{ __( 'No extra questions. The form asks only for a subject, category, order and message.', 'deskovi' ) }</p>
					) }

					<ol className="itsdesk-ff">
						{ drafts.map( ( d, i ) => {
							const id = `itsdesk-ff-${ d.key }`;
							return (
								<li key={ d.key } className="itsdesk-ff__item">
									<div className="itsdesk-ff__row">
										<div className="itsdesk-field itsdesk-ff__label">
											<label htmlFor={ `${ id }-label` }>{ __( 'Question', 'deskovi' ) }</label>
											<input
												id={ `${ id }-label` }
												className="itsdesk-input"
												maxLength={ 60 }
												placeholder={ __( 'For example: Which phone model?', 'deskovi' ) }
												value={ d.label }
												onChange={ ( e ) => update( i, { label: ( e.target as HTMLInputElement ).value } ) }
											/>
										</div>
										<div className="itsdesk-field itsdesk-ff__type">
											<label htmlFor={ `${ id }-type` }>{ __( 'Answer type', 'deskovi' ) }</label>
											<select
												id={ `${ id }-type` }
												className="itsdesk-select"
												value={ d.type }
												onChange={ ( e ) => update( i, { type: ( e.target as HTMLSelectElement ).value as FormFieldType } ) }
											>
												{ ( [ 'text', 'select', 'checkbox' ] as FormFieldType[] ).map( ( t ) => (
													<option key={ t } value={ t }>{ typeLabel( t ) }</option>
												) ) }
											</select>
										</div>
									</div>

									{ d.type === 'select' && (
										<div className="itsdesk-field">
											<label htmlFor={ `${ id }-choices` }>{ __( 'Choices, one per line', 'deskovi' ) }</label>
											<textarea
												id={ `${ id }-choices` }
												className="itsdesk-input"
												rows={ 3 }
												value={ d.choices }
												onChange={ ( e ) => update( i, { choices: ( e.target as HTMLTextAreaElement ).value } ) }
											/>
										</div>
									) }

									<div className="itsdesk-ff__actions">
										{ d.type !== 'checkbox' ? (
											<label htmlFor={ `${ id }-req` } className="itsdesk-cats__check">
												<input
													id={ `${ id }-req` }
													type="checkbox"
													checked={ d.required }
													onChange={ ( e ) => update( i, { required: ( e.target as HTMLInputElement ).checked } ) }
												/>
												<span>{ __( 'Required', 'deskovi' ) }</span>
											</label>
										) : (
											<span className="itsdesk-admin__muted">{ __( 'Customers can leave it unticked.', 'deskovi' ) }</span>
										) }
										<span className="itsdesk-admin__spacer" />
										<button type="button" className="itsdesk-btn itsdesk-btn--ghost" disabled={ i === 0 } onClick={ () => move( i, -1 ) } aria-label={ __( 'Move up', 'deskovi' ) }>
											↑
										</button>
										<button type="button" className="itsdesk-btn itsdesk-btn--ghost" disabled={ i === drafts.length - 1 } onClick={ () => move( i, 1 ) } aria-label={ __( 'Move down', 'deskovi' ) }>
											↓
										</button>
										<button
											type="button"
											className="itsdesk-btn itsdesk-btn--ghost"
											onClick={ () => setDrafts( ( list ) => list.filter( ( _, j ) => j !== i ) ) }
										>
											{ __( 'Remove', 'deskovi' ) }
										</button>
									</div>
								</li>
							);
						} ) }
					</ol>

					<div className="itsdesk-admin__actions">
						<button type="button" className="itsdesk-btn itsdesk-btn--secondary" disabled={ full } onClick={ add }>
							{ __( 'Add a question', 'deskovi' ) }
						</button>
						<button type="button" className="itsdesk-btn itsdesk-btn--primary" disabled={ saving } onClick={ onSave }>
							{ saving ? __( 'Saving…', 'deskovi' ) : __( 'Save questions', 'deskovi' ) }
						</button>
					</div>
					{ full && (
						<p className="itsdesk-admin__muted">
							{ sprintf(
								/* translators: %d: maximum number of questions */
								__( 'You can add up to %d questions.', 'deskovi' ),
								config.max_fields
							) }
						</p>
					) }
				</>
			) }
		</div>
	);
}

/** The customer's answers at the top of a ticket, for agents. */
export function FormAnswers( { answers }: { answers?: FormAnswer[] } ) {
	if ( ! answers || answers.length === 0 ) {
		return null;
	}
	return (
		<dl className="itsdesk-answers" aria-label={ __( 'Answers from the ticket form', 'deskovi' ) }>
			{ answers.map( ( a ) => (
				<div key={ a.id + a.label }>
					<dt>{ a.label }</dt>
					<dd>{ a.type === 'checkbox' ? __( 'Yes', 'deskovi' ) : a.value }</dd>
				</div>
			) ) }
		</dl>
	);
}
