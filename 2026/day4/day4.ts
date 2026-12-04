import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example1 from './example1.ts';
import example2 from './example2.ts';
import input from './input.ts';

function part1( input: string ): number {
	let sum = 0;

	lines: for ( const line of input.split( '\n' ) ) {
		sizes: for ( let size = 1; size <= line.length; size++ ) {
			for ( let position = 0; position < size; position++ ) {
				let seen = null;

				for ( let i = position; i < line.length; i += size ) {
					const letter = line.at( i );

					if ( seen === null ) {
						if ( letter === '?' ) {
						} else {
							seen = letter;
						}
					} else {
						if ( seen !== letter && letter !== '?' ) {
							continue sizes;
						}
					}
				}
			}

			sum += size;
			continue lines;
		}

		throw new Error( `Failed on ${line}` );
	}

	return sum;
}

bench( 'part 1 example', () => part1( example1 ), 16 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string ) {
	return part1( input.lines().join( '' ) );
}

bench( 'part 2 example', () => part2( example2 ), 16 );

bench( 'part 2 input', () => part2( input ) );
