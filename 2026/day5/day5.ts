import '../../extensions.ts';
import { bench } from '../../bench.ts';

import example from './example.ts';
import input from './input.ts';
import { breadthFirstWalk, Vertex } from '../../pathfinder.ts';

function part1( input: string, maxDepth = 3, maxLength = Infinity ) {
	const buttons = new Map<string, ( input: number ) => number>(
		input.split( ' ' )
			.map( ( chunk: string ): [ string, ( input: number ) => number ] => {
				if ( chunk === '[oct]' ) {
					return [ chunk, ( input: number ): number => parseInt( input.toString( 8 ) ) ];
				}
				if ( chunk === '[bksp]' ) {
					return [ chunk, ( input: number ): number => Math.floor( input / 10 ) ];
				}
				if ( chunk.at( 1 ) === '*' ) {
					const multiplier = parseInt( chunk.at( 2 )! );
					return [ chunk, ( input: number ): number => input * multiplier ];
				}
				if ( chunk.at( 1 ) === '/' ) {
					const divisor = parseInt( chunk.at( 2 )! );
					return [ chunk, ( input: number ): number => Math.floor( input / divisor ) ];
				}
				if ( chunk.at( 2 ) === '-' ) {
					const a = chunk.at( 1 )!;
					const b = chunk.at( 4 )!;
					return [ chunk, ( input: number ): number => parseInt( input.toString().replaceAll( a, b ) ) ];
				}
				const number = parseInt( chunk.at( 1 )! );
				return [ chunk, ( input: number ): number => input * 10 + number ];
			} )
	);

	class State implements Vertex {
		static all = new Map<number, State>();
		get edges() {
			const edges = new Map<State, number>();

			if ( this.depth === maxDepth ) {
				return edges;
			}

			for ( const [ name, button ] of buttons ) {
				const value = button( this.value );

				if ( value.toString().length > maxLength ) {
					continue;
				}

				let next = State.all.get( value );

				if ( typeof next === 'undefined' ) {
					next = new State( value, this.depth + 1 );
					State.all.set( value, next );
				}

				edges.set( next, 0 );
			};

			return edges;
		}
		traversible = true;
		is( other: State ): boolean {
			return this.value === other.value;
		}
		constructor( public value: number, public depth = 0 ) { }
	}

	for ( const [] of breadthFirstWalk( new State( 0 ) ) ) { }

	return State.all.valuesArray().pluck( 'value' ).sum();
}

bench( 'part 1 example', () => part1( example ), 4268 );

bench( 'part 1 input', () => part1( input ) );

function part2( input: string ) {
	return part1( input, Infinity, 4 );
}

bench( 'part 2 example', () => part2( example ), 35332647 );

bench( 'part 2 input', () => part2( input ) );
