import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';
import { matrixFromMappedTriangles, matrixMultiply } from '../../maths.ts';

type EdgeType = 'middle' | 'side' | 'corner';

function buildGrid( input: string ) {
	const edges: [ number, number ][] = input
		.split( '\n' )
		.flatMap( line => {
			const [ from, to ] = line.split( '-' );
			return to.split( ',' ).map<[ number, number ]>( n => [ parseInt( from ), parseInt( n ) ] );
		} );

	const edgeMap = new Map<number, number[]>();
	const edgeType = new Map<number, EdgeType>();

	for ( const [ a, b ] of edges ) {
		edgeMap.push( a, b );
		edgeMap.push( b, a );
	}

	for ( const [ value, edges ] of edgeMap ) {
		switch ( edges.length ) {
			default: throw new Error( 'Unsupported edge count' );
			case 2:
				edgeType.set( value, 'corner' );
				break;
			case 3:
				edgeType.set( value, 'side' );
				break;
			case 4:
				edgeType.set( value, 'middle' );
				break;
		}
	}

	// Sanity check
	const degenerate = edgeMap.entries().filter( ( [ _, edges ] ) => edges.length === 1 ).toArray();
	const corners = edgeMap.entries().filter( ( [ _, edges ] ) => edges.length === 2 ).toArray();

	if ( degenerate.length > 0 ) {
		throw new Error( 'Degenerate cells found', { cause: degenerate } );
	}

	if ( corners.length > 4 ) {
		throw new Error( 'Too many corners found', { cause: corners } );
	}

	const start = edgeMap.entries().find( ( [ _, edges ] ) => edges.length === 2 )![ 0 ];

	const seen = new Set<number>( [ start ] );

	const grid: number[][] = [
		[ start ],
	];

	const findEdgeByType = ( value: number, type: EdgeType, expectedSeen: number ) => {
		return edgeMap.get( value )!
			.filter( edge => edgeType.get( edge )! === type && !seen.has( edge ) && seen.intersection( new Set( edgeMap.get( edge )! ) ).size === expectedSeen ).at( 0 );
	}

	// Build the top edge
	// Keep attaching cells that have only three edges
	while ( true ) {
		const last = grid[ 0 ].at( -1 )!;
		const next = findEdgeByType( last, 'side', 1 );

		if ( typeof next === 'undefined' ) {
			// Add the corner
			const next = findEdgeByType( last, 'corner', 1 );

			if ( typeof next === 'undefined' ) {
				throw new Error( 'Expected corner' );
			}

			grid[ 0 ].push( next );
			seen.add( next );
			break;
		}

		grid[ 0 ].push( next );
		seen.add( next );
	}

	// Build the middle rows
	let y = 0;
	while ( true ) {
		y++;

		const above = grid[ y - 1 ][ 0 ];
		const below = findEdgeByType( above, 'side', 1 );

		if ( typeof below === 'undefined' ) {
			// Reached the bottom row
			break;
		}

		grid[ y ] = [ below ];
		seen.add( below );

		while ( true ) {
			const last = grid[ y ].at( -1 )!;
			const next = findEdgeByType( last, 'middle', 2 );

			if ( typeof next === 'undefined' ) {
				// Add the side
				const next = findEdgeByType( last, 'side', 2 );

				if ( typeof next === 'undefined' ) {
					throw new Error( 'Expected side' );
				}

				grid[ y ].push( next );
				seen.add( next );

				if ( grid[ y ].length !== grid[ 0 ].length ) {
					throw new Error( 'Row size inconsistent' );
				}

				break;
			}

			grid[ y ].push( next );
			seen.add( next );
		}
	}

	// Build the bottom row
	const above = grid[ y - 1 ][ 0 ];
	const below = findEdgeByType( above, 'corner', 1 );

	if ( typeof below === 'undefined' ) {
		throw new Error( 'Expected corner' );
	}

	grid[ y ] = [ below ];
	seen.add( below );

	while ( true ) {
		const last = grid[ y ].at( -1 )!;
		const next = findEdgeByType( last, 'side', 2 );

		if ( typeof next === 'undefined' ) {
			// Add the corner
			const next = findEdgeByType( last, 'corner', 2 );

			if ( typeof next === 'undefined' ) {
				throw new Error( 'Expected corner' );
			}

			grid[ y ].push( next );
			seen.add( next );

			if ( grid[ y ].length !== grid[ 0 ].length ) {
				throw new Error( 'Row size inconsistent' );
			}

			break;
		}

		grid[ y ].push( next );
		seen.add( next );
	}

	return grid;
}

function part1( input: string ) {
	const grid = buildGrid( input );

	return grid[ Math.floor( grid.length / 2 ) ][ Math.floor( grid[ 0 ].length / 2 ) ];
}

bench( 'part 1 example', () => part1( example ), 6 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string, targets: [ [ number, number ], [ number, number ], [ number, number ] ], lookup: number ): string {
	const values = buildGrid( input );

	const coords = new Map<number, [ number, number ]>(
		values.flatMap( ( row, y ) => row.map( ( value, x ) => [ value, [ x, y ] ] ) )
	);

	const matrix = matrixFromMappedTriangles(
		[ coords.get( 1 )!, coords.get( 2 )!, coords.get( 3 )! ],
		targets,
	);

	const transform = ( [ x, y ]: [ number, number ] ) => {
		const result = matrixMultiply( matrix, [ [ x ], [ y ], [ 1 ] ] );
		return [ result[ 0 ][ 0 ], result[ 1 ][ 0 ] ];
	};

	return transform( coords.get( lookup )! )
		.map( n => parseFloat( n.toPrecision( 5 ) ) )
		.join( ',' );
}

bench( 'part 2 example', () => part2( example, [ [ 11, 20 ], [ 10, 22 ], [ 12, 20 ] ], 7 ), '12,22' );

bench( 'part 2 input', () => part2( input, [ [ 47, 30 ], [ 29, 59 ], [ 56, 35 ] ], 2026 ) );
