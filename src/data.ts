import { FootballSpec, PitchZone, PlayerPosition, PassingPlayer, TacticCard, AttackStep } from './types';

export const FOOTBALL_SPECS: FootballSpec[] = [
  {
    id: 'circumference',
    title: 'Circumference',
    value: '68 – 70',
    metric: 'cm',
    description: 'The golden ratio of aerodynamics. Large enough for precision control, small enough to travel at over 120 km/h.'
  },
  {
    id: 'weight',
    title: 'Weight',
    value: '410 – 450',
    metric: 'grams',
    description: 'Perfected by physics. Light enough to be lofted with ease, heavy enough to resist minor atmospheric disturbances.'
  },
  {
    id: 'panels',
    title: 'Structure',
    value: '32',
    metric: 'panels',
    description: 'The iconic truncated icosahedron: 20 regular hexagons and 12 regular pentagons. It distributes impact tension perfectly.'
  },
  {
    id: 'pressure',
    title: 'Internal Pressure',
    value: '0.6 – 1.1',
    metric: 'atmospheres',
    description: 'Controls the coefficient of restitution. Ensures the ball bounces true and transfers kinetic energy perfectly.'
  }
];

export const PITCH_ZONES: PitchZone[] = [
  {
    id: 'centre-circle',
    name: 'Centre Circle',
    tagline: 'The Genesis',
    description: 'A circle of 9.15m radius. Every half and every goal starts here. No opponent is allowed inside until the ball is touched.',
    coordinates: { x: 50, y: 50, w: 18, h: 36, shape: 'circle', cx: 50, cy: 50, r: 9.15 }
  },
  {
    id: 'halfway-line',
    name: 'Halfway Line',
    tagline: 'The Border',
    description: 'Splits the battlefield into two equal territories. It dictates offside limits and defines home defensive boundaries.',
    coordinates: { x: 49.5, y: 0, w: 1, h: 100, shape: 'rect' }
  },
  {
    id: 'penalty-box',
    name: 'Penalty Box',
    tagline: 'The Crucible',
    description: 'The critical 18-yard box. Inside this boundary, defenders must not foul, and goalkeepers may use their hands. Drama peaks here.',
    coordinates: { x: 83.5, y: 15, w: 16.5, h: 70, shape: 'rect' }
  },
  {
    id: 'goal-area',
    name: 'Goal Area',
    tagline: 'The Sanctuary',
    description: 'The 6-yard box. The goalkeeper\'s absolute domain. Goal kicks are taken from here, and close-quarters blocks are executed.',
    coordinates: { x: 94.5, y: 35, w: 5.5, h: 30, shape: 'rect' }
  },
  {
    id: 'corner-arc',
    name: 'Corner Arc',
    tagline: 'The Launchpad',
    description: 'A tiny 1m radius arc. From here, players curl whipping crosses into the crowded penalty box, hunting headers.',
    coordinates: { x: 0, y: 0, w: 4, h: 8, shape: 'arc' }
  }
];

export const PLAYER_POSITIONS: PlayerPosition[] = [
  {
    id: 'gk',
    abbreviation: 'GK',
    name: 'Goalkeeper',
    oneLiner: 'The ultimate gatekeeper.',
    description: 'The only player allowed to use hands, shielding the 7.32m wide net. Initiates attacks with deep tactical vision.',
    coordinates: { x: 8, y: 50 },
    color: '#0df2c9',
    role: 'goalkeeper'
  },
  {
    id: 'cb-l',
    abbreviation: 'CB',
    name: 'Centre-back',
    oneLiner: 'The defensive anchor.',
    description: 'Defuses aerial threats, blocks striker runs, and initiates play with composure. Air-tight spatial awareness.',
    coordinates: { x: 25, y: 35 },
    color: '#e5e7eb',
    role: 'defense'
  },
  {
    id: 'cb-r',
    abbreviation: 'CB',
    name: 'Centre-back',
    oneLiner: 'The defensive anchor.',
    description: 'Organizes the offside trap, physical shield, and distributes cleanly under extreme high press.',
    coordinates: { x: 25, y: 65 },
    color: '#e5e7eb',
    role: 'defense'
  },
  {
    id: 'lb',
    abbreviation: 'LB',
    name: 'Left-back',
    oneLiner: 'The flank engine.',
    description: 'Guards the left channel defensively and bombs forward on wide overlapping runs to cross into the box.',
    coordinates: { x: 30, y: 15 },
    color: '#e5e7eb',
    role: 'defense'
  },
  {
    id: 'rb',
    abbreviation: 'RB',
    name: 'Right-back',
    oneLiner: 'The speed merchant.',
    description: 'Chases speedy wingers down the sideline. Seamlessly transitions into a supplementary winger on attack.',
    coordinates: { x: 30, y: 85 },
    color: '#e5e7eb',
    role: 'defense'
  },
  {
    id: 'cdm',
    abbreviation: 'DM',
    name: 'Defensive Midfielder',
    oneLiner: 'The tactical heart.',
    description: 'Breaks up opposition passing routes. The pivot that safely recycles the ball between defense and attack.',
    coordinates: { x: 45, y: 50 },
    color: '#0df2c9',
    role: 'midfield'
  },
  {
    id: 'cm-l',
    abbreviation: 'AM',
    name: 'Attacking Midfielder',
    oneLiner: 'The creative catalyst.',
    description: 'Feeds incisive through-balls to strikers. Possesses elite technical dribbling, vision, and long-range shooting.',
    coordinates: { x: 62, y: 30 },
    color: '#e5e7eb',
    role: 'midfield'
  },
  {
    id: 'cm-r',
    abbreviation: 'AM',
    name: 'Attacking Midfielder',
    oneLiner: 'The pocket playmaker.',
    description: 'Navigates tight spaces between opposition lines, drawing defenders and unleashing explosive final-third actions.',
    coordinates: { x: 62, y: 70 },
    color: '#e5e7eb',
    role: 'midfield'
  },
  {
    id: 'lw',
    abbreviation: 'LW',
    name: 'Left Winger',
    oneLiner: 'The creative magician.',
    description: 'Uses breathtaking acceleration and skill to cut inside on their stronger foot, aiming to shoot or key pass.',
    coordinates: { x: 80, y: 20 },
    color: '#e5e7eb',
    role: 'attack'
  },
  {
    id: 'rw',
    abbreviation: 'RW',
    name: 'Right Winger',
    oneLiner: 'The sideline wizard.',
    description: 'Hugs the touchline to stretch defense. Executes sudden changes of pace and lethal whip crosses.',
    coordinates: { x: 80, y: 80 },
    color: '#e5e7eb',
    role: 'attack'
  },
  {
    id: 'st',
    abbreviation: 'ST',
    name: 'Striker',
    oneLiner: 'The lethal finisher.',
    description: 'Operates in the danger zone. Converts fractions of seconds and tight angles into pure scoreboard momentum.',
    coordinates: { x: 88, y: 50 },
    color: '#0df2c9',
    role: 'attack'
  }
];

export const PASSING_PLAYERS: PassingPlayer[] = [
  {
    id: 'you',
    name: 'You (Midfielder)',
    role: 'Ball Carrier',
    x: 20,
    y: 50,
    status: 'open_run',
    statusLabel: 'Carrier',
    explanation: 'You hold the ball in midfield. The pressure is closing in. Every millisecond counts.'
  },
  {
    id: 'player-back',
    name: 'Centre-back',
    role: 'Safety Switch',
    x: 15,
    y: 80,
    status: 'open_run',
    statusLabel: 'Safe Option (98% Success)',
    explanation: 'Passing backward resets the clock and pulls the pressing opponent out of position. It maintains possession.'
  },
  {
    id: 'player-marked',
    name: 'Striker',
    role: 'Target Man',
    x: 75,
    y: 50,
    status: 'marked',
    statusLabel: 'Dangerous (High Risk)',
    explanation: 'He is tightly guarded by a tall defender. Passing directly here will likely cause a lethal counter-attack.'
  },
  {
    id: 'player-wing-run',
    name: 'Winger (Run)',
    role: 'Incisive Run',
    x: 65,
    y: 20,
    status: 'open_run',
    statusLabel: 'Creative Pass (Glows)',
    explanation: 'He is sprinting into open space behind the full-back. A weighted pass into his path unlocks the entire flank.'
  },
  {
    id: 'player-covered',
    name: 'Left Midfielder',
    role: 'Blocked Pivot',
    x: 45,
    y: 40,
    status: 'covered',
    statusLabel: 'Blocked passing lane',
    explanation: 'An opponent sits directly in the line of sight. This pass will be intercepted immediately.'
  }
];

export const TACTICS_CARDS: TacticCard[] = [
  {
    id: 'counter-attack',
    name: 'Counter Attack',
    tagline: 'Lethal Velocity',
    description: 'Lure the opponent deep into your territory. The instant they make a mistake, strike forward with immediate, explosive verticality before they can organize.',
    concept: 'Exploiting unoccupied space in transition.',
    players: [
      { id: 'def1', isAttacker: false, initial: { x: 30, y: 40 }, active: { x: 35, y: 42 } },
      { id: 'def2', isAttacker: false, initial: { x: 32, y: 60 }, active: { x: 38, y: 55 } },
      { id: 'atk1', isAttacker: true, initial: { x: 25, y: 50 }, active: { x: 50, y: 45 } },
      { id: 'atk2', isAttacker: true, initial: { x: 40, y: 25 }, active: { x: 75, y: 15 } },
      { id: 'atk3', isAttacker: true, initial: { x: 45, y: 75 }, active: { x: 80, y: 80 } }
    ],
    ballInitial: { x: 25, y: 50 },
    ballActive: { x: 70, y: 20 }
  },
  {
    id: 'high-press',
    name: 'High Press',
    tagline: 'Sustained Suffocation',
    description: 'Defend by attacking. Instead of retreating, push all players into the opposition half to close down angles, force rushed clearances, and win the ball close to their goal.',
    concept: 'Defending high up the pitch to force errors.',
    players: [
      { id: 'def1', isAttacker: false, initial: { x: 85, y: 35 }, active: { x: 88, y: 38 } },
      { id: 'def2', isAttacker: false, initial: { x: 85, y: 65 }, active: { x: 87, y: 60 } },
      { id: 'atk1', isAttacker: true, initial: { x: 70, y: 50 }, active: { x: 83, y: 42 } },
      { id: 'atk2', isAttacker: true, initial: { x: 65, y: 25 }, active: { x: 80, y: 30 } },
      { id: 'atk3', isAttacker: true, initial: { x: 65, y: 75 }, active: { x: 81, y: 68 } }
    ],
    ballInitial: { x: 85, y: 35 },
    ballActive: { x: 83, y: 41 }
  },
  {
    id: 'low-block',
    name: 'Low Block',
    tagline: 'The Impenetrable Wall',
    description: 'Park the bus. Compress all eleven players in a extremely tight formation inside your defensive third. Surrender ball possession entirely to deny the opponent any space to penetrate.',
    concept: 'Absolute defensive compaction.',
    players: [
      { id: 'def1', isAttacker: false, initial: { x: 20, y: 30 }, active: { x: 18, y: 32 } },
      { id: 'def2', isAttacker: false, initial: { x: 20, y: 50 }, active: { x: 17, y: 50 } },
      { id: 'def3', isAttacker: false, initial: { x: 20, y: 70 }, active: { x: 18, y: 68 } },
      { id: 'atk1', isAttacker: true, initial: { x: 35, y: 35 }, active: { x: 25, y: 36 } },
      { id: 'atk2', isAttacker: true, initial: { x: 35, y: 65 }, active: { x: 26, y: 64 } }
    ],
    ballInitial: { x: 35, y: 35 },
    ballActive: { x: 27, y: 38 }
  },
  {
    id: 'offside-trap',
    name: 'Offside Trap',
    tagline: 'The Invisible Rope',
    description: 'A dangerous high-wire act. The entire defensive line steps forward in absolute unison a split-second before the pass is kicked, catching the running attacker offside.',
    concept: 'Defensive coordination as an active weapon.',
    players: [
      { id: 'def1', isAttacker: false, initial: { x: 45, y: 30 }, active: { x: 55, y: 30 } },
      { id: 'def2', isAttacker: false, initial: { x: 45, y: 50 }, active: { x: 55, y: 50 } },
      { id: 'def3', isAttacker: false, initial: { x: 45, y: 70 }, active: { x: 55, y: 70 } },
      { id: 'atk1', isAttacker: true, initial: { x: 48, y: 45 }, active: { x: 52, y: 45 } }
    ],
    ballInitial: { x: 25, y: 15 },
    ballActive: { x: 40, y: 15 }
  }
];

export const ATTACK_STEPS: AttackStep[] = [
  {
    id: 1,
    name: '1. The Decisive Pass',
    description: 'The defensive midfielder slots a low, rapid pass into the attacking midfielder who turns inside.',
    actionText: 'Midfielder receives the ball and scans options',
    ballPos: { x: 42, y: 50 },
    activePlayers: ['dm', 'am']
  },
  {
    id: 2,
    name: '2. The Overlap Run',
    description: 'The full-back sprints at full-speed past the winger on the outside, dragging a defender with him.',
    actionText: 'Full-back makes an overlapping run',
    ballPos: { x: 65, y: 30 },
    activePlayers: ['rb', 'rw']
  },
  {
    id: 3,
    name: '3. The Whipped Cross',
    description: 'The ball is whipped in a curling arc across the face of the box, away from the goalie and into the striker\'s path.',
    actionText: 'Perfect cross is delivered to the 6-yard line',
    ballPos: { x: 88, y: 25 },
    activePlayers: ['rb', 'st']
  },
  {
    id: 4,
    name: '4. The Clinical Finish',
    description: 'The striker redirects the ball first-time with extreme precision into the far corner. Goal!',
    actionText: 'Striker headers the ball into the top corner',
    ballPos: { x: 96, y: 48 },
    activePlayers: ['st', 'gk']
  }
];
