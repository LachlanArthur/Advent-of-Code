import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example1 from './example1.ts';
import example2 from './example2.ts';
import input from './input.ts';

function part1( input: string ): number {
	return input
		.lines()
		.map( ( pattern ): number => {

			for ( let length = 1; length <= pattern.length; length++ ) {
				if (
					pattern.split( '' )
						.chunks( length )
						.transpose( true )
						.map( slice => slice.filter( char => typeof char === 'string' && char !== '?' ) )
						.every( slice => slice.length === 0 || slice.countUnique().size === 1 )
				) {
					return length;
				}
			}

			throw new Error( `Failed on ${pattern}` );
		} )
		.sum()
}

bench( 'part 1 example', () => part1( example1 ), 16 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string ) {
	return part1( input.lines().join( '' ) );
}

bench( 'part 2 example', () => part2( example2 ), 16 );

bench( 'part 2 input', () => part2( input ) );
