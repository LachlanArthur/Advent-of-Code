import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';
import { triangleNumber, triangleNumberInverse } from '../../maths.ts';

function getChar( seed: string, position: number ) {
	if ( position < seed.length ) {
		return seed[ position ];
	}

	// See git commit history for visualisation helpers

	const stepCount = triangleNumberInverse( position - seed.length ) + 1; // Plus one because function returns closest minimum
	const positionInLastStep = position - triangleNumber( stepCount - 1 ) - seed.length;
	const previousPosition = stepCount - 1 + ( stepCount - positionInLastStep ) - 1;

	return getChar( seed, previousPosition );
}

function part1( input: string, offsetExtra = 0 ) {
	const [ seed, offsetString, lengthString ] = input.split( '\n' )
		.map( line => line.split( ': ' )[ 1 ] );
	const offset = parseInt( offsetString ) + offsetExtra - 1;
	const length = parseInt( lengthString );

	let output = '';

	for ( let i = 0; i < length; i++ ) {
		output += getChar( seed, offset + i );
	}

	return output;
}

bench( 'part 1 example', () => part1( example ), 'dceacbed' );

bench( 'part 1 input', () => part1( input ) );

bench( 'part 2 example', () => part1( example, 100000000000000 ), 'edebcaac' );

bench( 'part 2 input', () => part1( input, 100000000000000 ) );
