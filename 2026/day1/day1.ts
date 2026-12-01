import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';

function part1( input: string ) {
	return input
		.linesToNumbers()
		.countUnique()
		.sortByValueDesc()
		.keysArray()
		.takeFirst( 3 )
		.product()
}

bench( 'part 1 example', () => part1( example ), 186276 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string ) {
	return input
		.linesToNumbers()
		.countUnique()
		.sortByValueAsc()
		.keysArray()
		.takeFirst( 3 )
		.product()
}

bench( 'part 2 example', () => part2( example ), 193050 );

bench( 'part 2 input', () => part2( input ) );
