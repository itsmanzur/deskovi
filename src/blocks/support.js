/**
 * "Deskovi support" block: the editor side. The block renders on the server (Embed::render_block),
 * so the editor shows a placeholder and a choice of the view the page starts on.
 */
import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, Placeholder, SelectControl } from '@wordpress/components';
import { createElement as el } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

const ICON = el(
	'svg',
	{ width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
	el( 'path', {
		d: 'M4 7.5C4 5.567 5.567 4 7.5 4H16.5C18.433 4 20 5.567 20 7.5V13.5C20 15.433 18.433 17 16.5 17H11L7 20V17H7.5C5.567 17 4 15.433 4 13.5V7.5Z',
		stroke: 'currentColor',
		strokeWidth: 1.75,
		strokeLinejoin: 'round',
	} ),
	el( 'path', {
		d: 'M8 9.5H16M8 12.5H13',
		stroke: 'currentColor',
		strokeWidth: 1.75,
		strokeLinecap: 'round',
	} )
);

registerBlockType( 'deskovi/support', {
	apiVersion: 3,
	title: __( 'Deskovi support', 'deskovi' ),
	description: __(
		'Customers see their tickets, reply and open new ones. Guests can log in or continue with their order number and billing email.',
		'deskovi'
	),
	category: 'widgets',
	icon: ICON,
	keywords: [ __( 'support', 'deskovi' ), __( 'tickets', 'deskovi' ), __( 'help', 'deskovi' ) ],
	attributes: {
		view: { type: 'string', enum: [ 'tickets', 'new' ], default: 'tickets' },
	},
	supports: { html: false, align: [ 'wide', 'full' ] },
	edit: function Edit( { attributes, setAttributes } ) {
		const blockProps = useBlockProps();
		const view = attributes.view === 'new' ? 'new' : 'tickets';
		return el(
			'div',
			blockProps,
			el(
				InspectorControls,
				null,
				el(
					PanelBody,
					{ title: __( 'Settings', 'deskovi' ) },
					el( SelectControl, {
						label: __( 'Start on', 'deskovi' ),
						value: view,
						options: [
							{ label: __( 'Their tickets', 'deskovi' ), value: 'tickets' },
							{ label: __( 'New ticket form', 'deskovi' ), value: 'new' },
						],
						onChange: ( value ) => setAttributes( { view: value } ),
						__nextHasNoMarginBottom: true,
					} )
				)
			),
			el(
				Placeholder,
				{
					icon: ICON,
					label: __( 'Deskovi support', 'deskovi' ),
					instructions:
						view === 'new'
							? __( 'Shows the new ticket form here on the live page.', 'deskovi' )
							: __( "Shows the customer's tickets here on the live page.", 'deskovi' ),
				}
			)
		);
	},
	save: () => null,
} );
