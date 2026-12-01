/**
 * "Deskovi help center" and "Deskovi help search" blocks: the editor side. Both render on the
 * server (Itsdesk\Help\Center), so the editor shows a placeholder.
 */
import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps } from '@wordpress/block-editor';
import { Placeholder } from '@wordpress/components';
import { createElement as el } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

const BOOK = el(
	'svg',
	{ width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
	el( 'path', {
		d: 'M5 5.5C5 4.672 5.672 4 6.5 4H18V18H6.5C5.672 18 5 18.672 5 19.5V5.5Z',
		stroke: 'currentColor',
		strokeWidth: 1.75,
		strokeLinejoin: 'round',
	} ),
	el( 'path', {
		d: 'M5 19.5C5 20.328 5.672 21 6.5 21H18V18M9 8H14',
		stroke: 'currentColor',
		strokeWidth: 1.75,
		strokeLinecap: 'round',
		strokeLinejoin: 'round',
	} )
);

const SEARCH = el(
	'svg',
	{ width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
	el( 'circle', { cx: 11, cy: 11, r: 6, stroke: 'currentColor', strokeWidth: 1.75 } ),
	el( 'path', { d: 'M15.5 15.5L20 20', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round' } )
);

function placeholder( icon, label, instructions ) {
	return function Edit() {
		return el( 'div', useBlockProps(), el( Placeholder, { icon, label, instructions } ) );
	};
}

registerBlockType( 'deskovi/help', {
	apiVersion: 3,
	title: __( 'Deskovi help center', 'deskovi' ),
	description: __(
		'Your help articles grouped by topic, with a search box. Customers can find an answer before they write to you.',
		'deskovi'
	),
	category: 'widgets',
	icon: BOOK,
	keywords: [ __( 'help', 'deskovi' ), __( 'knowledge base', 'deskovi' ), __( 'faq', 'deskovi' ) ],
	supports: { html: false, align: [ 'wide', 'full' ] },
	edit: placeholder(
		BOOK,
		__( 'Deskovi help center', 'deskovi' ),
		__( 'Shows your published help articles by topic, with a search box, on the live page. Write articles under Deskovi → Help articles.', 'deskovi' )
	),
	save: () => null,
} );

registerBlockType( 'deskovi/help-search', {
	apiVersion: 3,
	title: __( 'Deskovi help search', 'deskovi' ),
	description: __( 'A search box for your help articles. Results open on your help center page.', 'deskovi' ),
	category: 'widgets',
	icon: SEARCH,
	keywords: [ __( 'help', 'deskovi' ), __( 'search', 'deskovi' ), __( 'knowledge base', 'deskovi' ) ],
	supports: { html: false, align: [ 'wide', 'full' ] },
	edit: placeholder(
		SEARCH,
		__( 'Deskovi help search', 'deskovi' ),
		__( 'Shows a search box on the live page. It needs a help center page, chosen under Deskovi → Help center.', 'deskovi' )
	),
	save: () => null,
} );
