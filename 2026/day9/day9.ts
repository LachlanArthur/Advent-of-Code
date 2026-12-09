import '../../extensions.ts';
import { bench } from '../../bench.ts';

import { example1, example2, example3 } from './example.ts';
import input from './input.ts';
import { Cell, Grid } from "../../grid.ts";

function part1( input: string ) {
	const grid = Grid.fromString( input );

	const freeCells = new Set( grid.findCells( cell => cell.value === '.' ) );

	const upSet = new Set( [ '|', 'F', '7' ] );
	const downSet = new Set( [ '|', 'L', 'J' ] );
	const leftSet = new Set( [ '-', 'F', 'L' ] );
	const rightSet = new Set( [ '-', '7', 'J' ] );

	let updated = true;

	const updateCell = ( cell: Cell<string>, value: string ): Cell<string> => {
		cell.value = value;
		updated = true;
		freeCells.delete( cell );
		return cell;
	}

	while ( updated ) {
		updated = false;

		for ( const cell of freeCells ) {
			const { up, down, left, right } = cell;

			const mustUp = upSet.has( up?.value ?? '' );
			const mustDown = downSet.has( down?.value ?? '' );
			const mustLeft = leftSet.has( left?.value ?? '' );
			const mustRight = rightSet.has( right?.value ?? '' );

			const canUp = mustUp || up?.value === '.';
			const canDown = mustDown || down?.value === '.';
			const canLeft = mustLeft || left?.value === '.';
			const canRight = mustRight || right?.value === '.';

			const canMap = ( Number( canUp ) << 3 )
				+ ( Number( canDown ) << 2 )
				+ ( Number( canLeft ) << 1 )
				+ ( Number( canRight ) << 0 );

			// console.log( {
			// 	cell,
			// 	mustUp,
			// 	mustDown,
			// 	mustLeft,
			// 	mustRight,
			// 	canUp,
			// 	canDown,
			// 	canLeft,
			// 	canRight,
			// 	canMap: canMap.toString( 2 ),
			// } );

			// Place values where they are the only possible value
			switch ( canMap ) {
				//     udlr
				case 0b1010: // Up + Left
					updateCell( cell, 'J' );
					break;
				case 0b1001: // Up + Right
					updateCell( cell, 'L' );
					break;
				case 0b0110: // Down + Left
					updateCell( cell, '7' );
					break;
				case 0b0101: // Down + Right
					updateCell( cell, 'F' );
					break;
				case 0b1100: // Up + Down
					updateCell( cell, '|' );
					break;
				case 0b0011: // Left + Right
					updateCell( cell, '-' );
					break;
			}

			if ( !updated && mustUp && mustDown ) updateCell( cell, '|' );
			if ( !updated && mustLeft && mustRight ) updateCell( cell, '-' );
			if ( !updated && mustUp && mustLeft ) updateCell( cell, 'J' );
			if ( !updated && mustUp && mustRight ) updateCell( cell, 'L' );
			if ( !updated && mustDown && mustLeft ) updateCell( cell, '7' );
			if ( !updated && mustDown && mustRight ) updateCell( cell, 'F' );
		}
	}

	grid.render( cell => ( ( <Record<string, string>>{
		'.': '‧ ',
		'#': '█ ',
		'|': '│ ',
		'-': '──',
		'F': '╭─',
		'7': '╮ ',
		'L': '╰─',
		'J': '╯ ',
	} )[ cell!.value ] ) );

	const cost: Record<string, number> = {
		'|': 2,
		'-': 3,
		'F': 5,
		'7': 7,
		'L': 11,
		'J': 13,
	};

	return grid.flatCells()
		.map( cell => ( cost[ cell.value ] ?? 0 ) * ( 1 + cell.y + cell.x * 1000 ) )
		.sum()
}

bench( 'part 1 example 1', () => part1( example1 ), 290521 );
bench( 'part 1 example 2', () => part1( example2 ), 50104 );
bench( 'part 1 example 3', () => part1( example3 ), 1853455 );

bench( 'part 1 input', () => part1( input ) );

// function part2( input: string ) {

// }

// bench( 'part 2 example', () => part2( example ), 662985 );

// bench( 'part 2 input', () => part2( input ) );
