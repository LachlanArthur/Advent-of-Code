import '../../extensions.ts';
import { bench } from '../../bench.ts';

import input from './input.ts';

function part1( input: string ) {
	const forest = input.linesAndChars();

	const height = forest.length;
	const width = forest[ 0 ].length;

	let squares = 0;

	for ( let y = 0; y < height - 1; y++ ) {
		for ( let x = 0; x < width - 1; x++ ) {
			if ( forest[ y ][ x ] === '.' ) continue;

			for ( let x2 = x + 1; x2 < height; x2++ ) {
				if ( forest[ y ][ x2 ] === '.' ) continue;

				const size = x2 - x;

				if ( forest[ y + size ]?.[ x ] === '#' && forest[ y + size ][ x2 ] === '#' ) {
					squares++;
				}
			}
		}
	}

	return squares;
}

bench( 'part 1 example', () => part1( `#.#.#
.....
#.#.#
.....
#.#.#` ), 5 );

bench( 'part 1 example', () => part1( `#####
#####
#####
#####
#####
` ), 30 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string ) {
	const forest = input.linesAndChars();

	const height = forest.length;
	const width = forest[ 0 ].length;

	let squares = 0;

	for ( let y1 = 0; y1 < height - 1; y1++ ) {
		for ( let x1 = 0; x1 < width - 1; x1++ ) {
			if ( forest[ y1 ][ x1 ] === '.' ) continue;

			for ( let y2 = y1; y2 < width; y2++ ) {
				for ( let x2 = x1 + 1; x2 < height; x2++ ) {
					if ( forest[ y2 ][ x2 ] === '.' ) continue;

					const rise = y2 - y1;
					const run = x2 - x1;

					const y3 = y2 + run;
					const x3 = x2 - rise;

					const y4 = y3 - rise;
					const x4 = x3 - run;

					if ( forest[ y3 ]?.[ x3 ] === '#' && forest[ y4 ]?.[ x4 ] === '#' ) {
						squares++;
					}
				}
			}
		}
	}

	return squares;
}

bench( 'part 2 example', () => part2( `#.###
.##.#
##.##
.#.#.
.##.#` ), 5 );

bench( 'part 2 example', () => part2( `#######
#######
#######
#######
#######
#######
#######` ), 196 );

bench( 'part 2 input', () => part2( input ) );
