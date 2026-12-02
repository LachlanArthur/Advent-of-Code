import '../../extensions.ts';
import { bench } from '../../bench.ts';

import input from './input.ts';

function part1( input: string, instructionSet = 'roygbv', start = 'r' ) {
	const instructionSetChars = instructionSet.chars();
	const instructionSetIndices = instructionSetChars.flip();
	const instructionSetSize = instructionSetChars.length;

	const costMap: Record<string, Record<string, number>> = {}

	for ( const [ from, to ] of instructionSet.chars().crossJoinSelf() ) {
		costMap[ from ] ??= {};

		let fromIndex = instructionSetIndices[ from ];
		let toIndex = instructionSetIndices[ to ];

		if ( toIndex <= fromIndex ) {
			toIndex += instructionSetSize;
		}

		costMap[ from ][ to ] = toIndex - fromIndex;
	}

	return [ start ]
		.concat( input.chars() )
		.sliding( 2, 1, false )
		.map( ( [ from, to ] ) => costMap[ from ][ to ] )
		.sum();
}

bench( 'part 1 example 1', () => part1( 'obbvb' ), 16 );
bench( 'part 1 example 2', () => part1( 'roygbv' ), 11 );
bench( 'part 1 example 3', () => part1( 'vbgyor' ), 30 );
bench( 'part 1 example 4', () => part1( 'vvvvvv' ), 35 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string, instructionSet = 'roygbv', start = 'r' ) {
	const instructionSetChars = instructionSet.chars();
	const instructionSetIndices = instructionSetChars.flip();
	const instructionSetSize = instructionSetChars.length;

	const costMap: Record<string, Record<string, number>> = {}

	for ( const [ from, to ] of instructionSet.chars().crossJoinSelf() ) {
		costMap[ from ] ??= {};

		let fromIndex = instructionSetIndices[ from ];
		let toIndex = instructionSetIndices[ to ];

		if ( toIndex <= fromIndex ) {
			toIndex += instructionSetSize;
		}

		costMap[ from ][ to ] = toIndex - fromIndex;
	}

	return [ start ]
		.concat( input.chars().sort( ( a, b ) => costMap[ 'r' ][ b ] - costMap[ 'r' ][ a ] ) )
		.sliding( 2, 1, false )
		.map( ( [ from, to ] ) => costMap[ from ][ to ] )
		.sum();
}

bench( 'part 2 example 1', () => part2( 'rybryb' ), 32 );
bench( 'part 2 example 2', () => part2( 'vrvbvg' ), 33 );
bench( 'part 2 example 3', () => part2( 'groovyyoyo' ), 55 );
bench( 'part 2 example 4', () => part2( 'roygbvroygbvroygbv' ), 103 );

bench( 'part 2 input', () => part2( input ) );
