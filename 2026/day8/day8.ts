import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';

function part1( input: string ) {
	const [ seed, offsetString, lengthString ] = input.split( '\n' )
		.map( line => line.split( ': ' )[ 1 ] );
	const offset = parseInt( offsetString );
	const length = parseInt( lengthString );

	let state = seed;

	for ( let i = 0; state.length < offset + length; i++ ) {
		state = state.concat( state.substring( i, i + i + 1 ).split( '' ).reverse().join( '' ) );
	}

	return state.substring( offset - 1, offset - 1 + length );
}

bench( 'part 1 example', () => part1( example ), 'dceacbed' );

bench( 'part 1 input', () => part1( input ) );

// function part2( input: string ) {

// }

// bench( 'part 2 example', () => part2( example ), undefined );

// bench( 'part 2 input', () => part2( input ) );
