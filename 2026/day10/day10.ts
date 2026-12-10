import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';

import { Grid } from "../../grid.ts";
import { AStarGrid, GridVertex } from "../../pathfinder.ts";

function part1( input: string ) {
	const regions = input.split( '\n\n' );

	let output = 1;

	for ( const region of regions ) {
		const area = Grid.fromString( region );

		let pathLengths = 0;

		const robots = area.findCells( cell => cell.value === '@' );
		const shelters = area.findCells( cell => cell.value === 'S' );

		for ( const [ robot, shelter ] of [ robots, shelters ].transpose() ) {
			const pathfinder = AStarGrid.fromGrid(
				area,
				cell => {
					const vert = new GridVertex<string>( cell.x, cell.y, cell.value );
					if ( cell.value === '#' ) vert.traversible = false;
					return vert;
				},
			);

			const path = pathfinder.path(
				pathfinder.getVertex( robot.x, robot.y )!,
				pathfinder.getVertex( shelter.x, shelter.y )!,
			);

			pathLengths += path.length - 1;
		}

		output *= pathLengths
	}

	return output;
}

bench( 'part 1 example', () => part1( example ), 48384 );

bench( 'part 1 input', () => part1( input ) );

// function part2( input: string ) {

// }

// bench( 'part 2 example', () => part2( example ), undefined );

// bench( 'part 2 input', () => part2( input ) );
