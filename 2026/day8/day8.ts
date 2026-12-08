import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';
import { triangleNumber, triangleNumberInverse } from '../../maths.ts';

function getChar( seed: string, position: number ) {
	if ( position < seed.length ) {
		return seed[ position ];
	}

	// console.group( 'Find', position + 1 );

	const stepCount = triangleNumberInverse( position - seed.length ) + 1; // Plus one because function returns closest minimum

	// console.log( 'Need %o steps to get to at least %o chars', stepCount, position + 1 );
	// console.log( 'Total length will be %o chars', triangleNumber( stepCount ) + seed.length );
	// console.log( 'Last step will add %o chars', stepCount );

	// console.log( '' );

	// const minStepCount = triangleNumberInverse( stepCount + stepCount - 1 - seed.length ) + 1;
	// console.log( 'Last step contents will come from step %o with length %o chars', minStepCount, triangleNumber( minStepCount ) + seed.length );
	// console.log( 'Last step contents substring will be offset %o length %o', minStepCount - 1, minStepCount );

	const positionInLastStep = position - triangleNumber( stepCount - 1 ) - seed.length;
	// console.log( 'Position in last step: %o', positionInLastStep + 1 );

	const previousPosition = stepCount - 1 + ( stepCount - positionInLastStep ) - 1;
	// console.log( 'Previous position to search: %o', previousPosition + 1 );

	// let state = seed;

	// console.log( '%s %s', ' '.repeat( Math.log10( stepCount ) + 1 ), state );

	// for ( let i = 0; state.length <= position; i++ ) {
	// 	const next = state.substring( i, i + i + 1 ).split( '' ).reverse().join( '' );
	// 	console.log( '%c%s %c%s%c%s%c%s%c%s %c+%s%c = %s',
	// 		'color:yellow', ( i + 1 ).toString().padStart( Math.log10( stepCount ) + 1, ' ' ),
	// 		'color:initial', state.substring( 0, i ),
	// 		'color:orange', state.substring( i, i + i + 1 ),
	// 		'color:initial', state.substring( i + i + 1 ),
	// 		'color:red', next,
	// 		'color:yellow', next.length,
	// 		'color:inherit', state.length + next.length,
	// 	);
	// 	state = state.concat( next );
	// }

	// console.log( '%s %s%c%s%c%s',
	// 	' '.repeat( Math.log10( stepCount ) + 1 ),
	// 	state.substring( 0, position ),
	// 	'color:green', state.substring( position, position + 1 ),
	// 	'color:initial', state.substring( position + 1 ),
	// );

	// console.groupEnd();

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
