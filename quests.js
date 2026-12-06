'use strict';

globalThis.Trails = [
  {
    name: 'First Moves', description: 'Get to know the pieces',
    quests: [
      {
        id: 'rook', name: 'Rook Rally', skill: 'Go straight in any direction', piece: 'r', theme: 'lavender', kind: 'trail',
        rule: 'Rooks go straight along a row or column. They stop before their own pieces.',
        rounds: [
          { board: 'wrc3', start: 'c3', targets: ['c6'], goal: 'Slide the rook to the star.', hint: 'Stay in the rook’s column and slide up.', answer: ['c3c6'] },
          { board: 'wrg2', start: 'g2', targets: ['d2', 'd5'], goal: 'Pick up both stars with your rook.', hint: 'Slide left first, then up.', answer: ['g2d2', 'd2d5'] },
          { board: 'wrb2 wpb4', start: 'b2', targets: ['b6'], goal: 'Go around your pawn to reach the star.', hint: 'Try moving to the next column before going up.', answer: ['b2c2', 'c2c6', 'c6b6'] },
          { board: 'wrb3 wpd3', start: 'b3', targets: ['f3', 'f6'], goal: 'Go around your pawn to collect both stars.', hint: 'Go up first, then across. Come back down for the other star.', answer: ['b3b6', 'b6f6', 'f6f3'] },
        ],
      },
      {
        id: 'bishop', name: 'Bishop Bridges', skill: 'Travel on the diagonals', piece: 'b', theme: 'mint', kind: 'trail',
        rule: 'A bishop slides on a diagonal. It stays on the same color the whole time.',
        rounds: [
          { board: 'wbd3', start: 'd3', targets: ['f5'], goal: 'Follow the diagonal to the star.', hint: 'Go up and right by the same number of squares.', answer: ['d3f5'] },
          { board: 'wbb2', start: 'b2', targets: ['d4', 'f2'], goal: 'Collect two stars with one bishop.', hint: 'Use the two diagonals that meet in the middle.', answer: ['b2d4', 'd4f2'] },
          { board: 'wbc3 wpd4', start: 'c3', targets: ['f6'], goal: 'Find a diagonal detour around the pawn.', hint: 'Try the top-left diagonal first.', answer: ['c3a5', 'a5d8', 'd8f6'] },
          { board: 'wbf2 wpe3 bpb6', start: 'f2', targets: ['h4', 'b6'], goal: 'Find both stars. One is on a dark pawn.', hint: 'Start up and right, then use the diagonals near the top edge.', answer: ['f2h4', 'h4d8', 'd8b6'] },
        ],
      },
      {
        id: 'knight', name: 'Knight Hop', skill: 'Jump in an L shape', piece: 'n', theme: 'peach', kind: 'trail',
        rule: 'A knight goes two squares in one direction and one to the side. It can jump over pieces.',
        rounds: [
          { board: 'wnc3', start: 'c3', targets: ['d5'], goal: 'Make an L-shaped jump to the star.', hint: 'Count two squares up, then one right.', answer: ['c3d5'] },
          { board: 'wne3 wpe4 wpd4 wpf4 wpe2 wpd3 wpf3', start: 'e3', targets: ['f5'], goal: 'Jump over your own pawns.', hint: 'A knight can hop over the pawn right in front of it.', answer: ['e3f5'] },
          { board: 'wnb2', start: 'b2', targets: ['c4', 'e5'], goal: 'Collect two stars with two L-shaped jumps.', hint: 'Start with two up and one right.', answer: ['b2c4', 'c4e5'] },
          { board: 'wng2 wpf3 bpe3 bpd5', start: 'g2', targets: ['e3', 'd5'], goal: 'Capture both dark pawns with your knight.', hint: 'Start with two squares left and one up.', answer: ['g2e3', 'e3d5'] },
        ],
      },
      {
        id: 'pawn', name: 'Pawn Path', skill: 'Step forward and catch sideways', piece: 'p', theme: 'gold', kind: 'trail',
        rule: 'A white pawn walks up the board. It can take one or two steps from its starting row. To capture, it goes one square diagonally forward.',
        rounds: [
          { board: 'wpc3', start: 'c3', targets: ['c4'], goal: 'Take one step forward to the star.', hint: 'White pawns move toward the top of the board.', answer: ['c3c4'] },
          { board: 'wpf2', start: 'f2', targets: ['f4', 'f5'], goal: 'Reach both stars from the pawn’s starting row.', hint: 'The first move can go two squares if both are empty.', answer: ['f2f4', 'f4f5'] },
          { board: 'wpd4 bpe5 bpd5', start: 'd4', targets: ['e5', 'e6'], goal: 'Capture the pawn on the star, then step forward.', hint: 'Capture diagonally to the right. The pawn straight ahead blocks you.', answer: ['d4e5', 'e5e6'] },
          { board: 'wpb2 bpc3 bpd4 bpc5', start: 'b2', targets: ['c3', 'd4', 'c5'], goal: 'Zigzag up the board and capture three pawns.', hint: 'Capture diagonally to the right twice, then to the left.', answer: ['b2c3', 'c3d4', 'd4c5'] },
        ],
      },
      {
        id: 'queen', name: 'Queen Quest', skill: 'Mix straight and diagonal moves', piece: 'q', theme: 'rose', kind: 'trail',
        rule: 'The queen can slide straight like a rook or diagonally like a bishop.',
        rounds: [
          { board: 'wqe3', start: 'e3', targets: ['e6'], goal: 'Slide the queen straight to the star.', hint: 'Stay in the same column.', answer: ['e3e6'] },
          { board: 'wqf3', start: 'f3', targets: ['c6'], goal: 'Slide diagonally to reach the star.', hint: 'Go up and left by the same number of squares.', answer: ['f3c6'] },
          { board: 'wqb2 wpc2', start: 'b2', targets: ['e5', 'h5'], goal: 'Use a diagonal and a straight line to collect both stars.', hint: 'Start by sliding up and right.', answer: ['b2e5', 'e5h5'] },
        ],
      },
      {
        id: 'king', name: 'King Steps', skill: 'Take one step at a time', piece: 'k', theme: 'sky', kind: 'trail',
        rule: 'The king takes one step in any direction. A king can never step onto an attacked square.',
        rounds: [
          { board: 'wkd4', start: 'd4', targets: ['e5'], goal: 'Take one diagonal step onto the star.', hint: 'Try one square up and to the right.', answer: ['d4e5'] },
          { board: 'wkc3', start: 'c3', targets: ['d4', 'd5'], goal: 'Collect two stars one step at a time.', hint: 'Go up and right, then straight up.', answer: ['c3d4', 'd4d5'] },
          { board: 'wke3 bra4', start: 'e3', targets: ['f3', 'g3'], goal: 'Collect two stars below the dark rook’s row.', hint: 'The dark rook attacks all along its row. Stay one row below it.', answer: ['e3f3', 'f3g3'] },
          { board: 'wkc2 brd6', start: 'c2', targets: ['c3', 'c4', 'b5'], goal: 'Collect three stars while staying out of the rook’s way.', hint: 'Stay to the left of the dark rook’s column.', answer: ['c2c3', 'c3c4', 'c4b5'] },
        ],
      },
    ],
  },
  {
    name: 'Clever Moves', description: 'Capture, protect, and escape',
    quests: [
      {
        id: 'capture', name: 'Capture Quest', skill: 'Land on a dark piece', piece: 'b', theme: 'lavender', kind: 'capture',
        rule: 'Capture a piece by landing on its square. Your piece takes its place.',
        rounds: [
          { board: 'wbc3 bpe5 bpc6', start: 'c3', goal: 'Capture a dark pawn with your bishop.', hint: 'Look diagonally up and right.', success: 'The bishop caught the pawn on its diagonal.', answer: ['c3e5'] },
          { board: 'wnd4 brf5 bpf6 bpd6', start: 'd4', goal: 'Jump onto the dark rook.', target: 'f5', hint: 'Count two squares right and one up.', success: 'The rook was one knight jump away.', answer: ['d4f5'] },
          { board: 'wpe4 bpd5 bpe5', start: 'e4', goal: 'Capture a dark pawn with your pawn.', hint: 'A pawn captures on a forward diagonal.', success: 'Your pawn captured diagonally.', answer: ['e4d5'] },
          { board: 'wqd2 wpd4 bpa5 bpd6 bpf4', start: 'd2', target: 'f4', goal: 'Capture the marked dark pawn with your queen.', hint: 'Your pawn blocks the way straight up. Look along a diagonal.', success: 'Your queen reached the pawn by sliding diagonally.', answer: ['d2f4'] },
        ],
      },
      {
        id: 'safe', name: 'Safe Landing', skill: 'Capture without getting caught', piece: 'r', theme: 'mint', kind: 'safe',
        rule: 'Before you capture, look for dark pieces that could capture you back.',
        rounds: [
          { board: 'wrd4 bpd7 bph4 bbe8', start: 'd4', goal: 'Capture a pawn without letting another piece capture you back.', hint: 'The bishop protects the pawn near the top. Look to the right.', success: 'The pawn on the right had no defender.', answer: ['d4h4'] },
          { board: 'wnc3 bpb5 bpe4 bpf5', start: 'c3', goal: 'Find the pawn your knight can capture safely.', hint: 'Dark pawns attack diagonally toward the bottom.', success: 'No dark piece attacks your knight on that square.', answer: ['c3b5'] },
          { board: 'wqb3 bpb6 bpe3 brg6', start: 'b3', goal: 'Capture an undefended pawn with your queen.', hint: 'Check the dark rook’s row before you choose.', success: 'Your queen landed outside the dark rook’s reach.', answer: ['b3e3'] },
          { board: 'wbd3 bpb5 bpf5 brf8', start: 'd3', goal: 'Find a pawn your bishop can capture safely.', hint: 'Look down the dark rook’s column to see which pawn it protects.', success: 'The pawn on the left was outside the dark rook’s reach.', answer: ['d3b5'] },
        ],
      },
      {
        id: 'guard', name: 'Guard Duty', skill: 'Protect one of your pieces', piece: 'n', theme: 'peach', kind: 'guard',
        rule: 'You protect a piece when one of its teammates could capture back on its square.',
        rounds: [
          { board: 'wra2 wpd5 brd8', start: 'a2', target: 'd5', goal: 'Move the white rook to protect the marked pawn.', hint: 'Line up the rook with the pawn in a row or a column.', success: 'Your rook can capture back if the dark rook takes your pawn.', answer: ['a2d2'] },
          { board: 'wbc1 wpd4 bbe5', start: 'c1', target: 'd4', goal: 'Put your bishop on a diagonal that protects the marked pawn.', hint: 'Try moving the bishop one step up and left.', success: 'Your bishop and pawn are on the same diagonal.', answer: ['c1b2'] },
          { board: 'wnb2 wpd6 brh6', start: 'b2', target: 'd6', goal: 'Move the knight so it protects the marked pawn.', hint: 'Think of the square as two knight jumps from the pawn, one to get there and one to reach the pawn.', success: 'The knight could jump back to your pawn’s square if it were captured.', answer: ['b2c4'] },
          { board: 'wqg2 wpc5 brc8 bbf8', start: 'g2', target: 'c5', goal: 'Move your queen to protect the marked pawn.', hint: 'Try lining up your queen below the pawn in the same column.', success: 'Your queen can capture back if the dark rook takes your pawn.', answer: ['g2c2'] },
        ],
      },
      {
        id: 'escape', name: 'King Rescue', skill: 'Get out of check', piece: 'k', theme: 'gold', kind: 'escape',
        rule: 'When your king is in check, move it to safety, block the attack, or capture the attacker.',
        rounds: [
          { board: 'wke1 bke8 bre6', start: 'e1', goal: 'Your king is in check. Move it to safety.', hint: 'Get out of the dark rook’s column.', success: 'Your king stepped out of the rook’s attack.', answer: ['e1f1'] },
          { board: 'wka1 wrc2 bkh8 bra7', start: 'c2', mustUse: 'r', goal: 'Use your rook to block the check.', hint: 'Put your rook between the dark rook and your king.', success: 'Your rook blocks the line of attack.', answer: ['c2a2'] },
          { board: 'wkg1 wne1 bka8 bnf3', start: 'e1', mustUse: 'n', mustCapture: true, goal: 'Use your knight to capture the piece giving check.', hint: 'Count two squares up and one right from your knight.', success: 'Your knight captured the attacker.', answer: ['e1f3'] },
          { board: 'wkh1 wre2 bka8 bbd5', start: 'e2', mustUse: 'r', goal: 'Use your rook to block the bishop’s check.', hint: 'Trace the bishop’s diagonal. Put your rook on an empty square between the bishop and king.', success: 'Your rook broke the bishop’s line to the king.', answer: ['e2g2'] },
          { board: 'wkg1 bkh8 brg2 bpa5', start: 'g1', mustCapture: true, goal: 'Get out of check by capturing the rook with your king.', hint: 'Look at the rook next to your king. Is any dark piece protecting it?', success: 'Your king could take the rook because its square was safe.', answer: ['g1g2'] },
        ],
      },
    ],
  },
  {
    name: 'Castle Challenge', description: 'Plan one move ahead',
    quests: [
      {
        id: 'fork', name: 'Fork Finder', skill: 'Attack two pieces at once', piece: 'n', theme: 'lavender', kind: 'fork',
        rule: 'A fork is one move that attacks two pieces at once.',
        rounds: [
          { board: 'wnc3 bkd6 bqg5', start: 'c3', targets: ['d6', 'g5'], goal: 'Move the knight so it attacks both marked pieces.', hint: 'Try a square from which the knight has an L-shaped jump to each target.', success: 'The knight checks the king and attacks the queen.', answer: ['c3e4'] },
          { board: 'wne4 bke8 brh7', start: 'e4', targets: ['e8', 'h7'], goal: 'Find a knight fork on the king and rook.', hint: 'Try jumping two squares up and one right.', success: 'Black has to answer the check, and your knight threatens the rook.', answer: ['e4f6'] },
          { board: 'wra5 bkc8 bqg5', start: 'a5', targets: ['c8', 'g5'], goal: 'Find the square where your rook attacks both targets.', hint: 'Line up with the king’s column and the queen’s row.', success: 'The rook attacks in two straight lines.', answer: ['a5c5'] },
          { board: 'wna3 bkc7 brd6', start: 'a3', targets: ['c7', 'd6'], goal: 'Jump from the edge to fork the king and rook.', hint: 'Jump two squares up and one right. Look for an L to each dark piece.', success: 'The knight checks the king and threatens the rook at the same time.', answer: ['a3b5'] },
        ],
      },
      {
        id: 'promotion', name: 'Promotion Party', skill: 'Trade a pawn for a new piece', piece: 'q', theme: 'mint', kind: 'promote',
        rule: 'When a pawn reaches the far edge, it must become a queen, rook, bishop, or knight.',
        rounds: [
          { board: 'wpa7 wkh1 bkh6', start: 'a7', goal: 'Move your pawn to the far edge and pick any new piece.', hint: 'Push the pawn forward one square. Then choose the piece you want.', success: 'Your pawn reached the end and became a new piece.', answer: ['a7a8q'] },
          { board: 'wpe7 wkh1 bkb6 brf8 bne8', start: 'e7', goal: 'Capture a piece on the far edge and promote.', hint: 'The square straight ahead is blocked. Take the rook on the diagonal.', success: 'A pawn can capture and promote on the same move.', answer: ['e7f8q'] },
          { board: 'wpf7 wka1 bkh7', start: 'f7', goal: 'Promote to a piece that immediately checks the dark king.', hint: 'Which piece jumps two squares across and one down?', success: 'The new knight attacks the king in an L shape.', check: true, answer: ['f7f8n'] },
          { board: 'wpb7 wka1 bkh8', start: 'b7', goal: 'Promote and give check along the top row.', hint: 'Choose a piece that can move straight across the row.', success: 'Your new piece gives check all the way across the board.', check: true, answer: ['b7b8r'] },
        ],
      },
      {
        id: 'mate', name: 'Mate in One', skill: 'Give check with no escape', piece: 'r', theme: 'peach', kind: 'mate',
        rule: 'Checkmate means the king is in check and has no legal way to get safe.',
        rounds: [
          { board: 'wkf6 wqg6 bkh8', start: 'g6', goal: 'Checkmate the dark king in one move.', hint: 'Put the queen next to the king where your king can protect it.', success: 'The queen gives check, and your king protects the queen.', answer: ['g6g7'] },
          { board: 'wkg1 wra2 bkg8 bpf7 bpg7 bph7', start: 'a2', goal: 'Use the rook to deliver checkmate.', hint: 'The dark king’s pawns block its escape. Try the top row.', success: 'The rook checks along the back row, and the king is stuck behind its pawns.', answer: ['a2a8'] },
          { board: 'wkh2 wra6 wrb7 bkg8', start: 'a6', goal: 'Use your two rooks to make a ladder checkmate.', hint: 'One rook already covers the second row from the top. Use the other rook to give check.', success: 'One rook checks and the other covers every square on the escape row.', answer: ['a6a8'] },
          { board: 'wkg6 wra7 bkh8', start: 'a7', goal: 'Checkmate with your rook and king.', hint: 'The white king guards the nearest escape squares. Give check along the top row.', success: 'The rook gives check while your king covers the escape squares below.', answer: ['a7a8'] },
          { board: 'wka1 wbh6 wqg3 bkh8', start: 'g3', goal: 'Use your bishop and queen to checkmate in one move.', hint: 'Find the square next to the dark king that your bishop protects.', success: 'Your bishop protects your queen, and your queen covers every escape square.', answer: ['g3g7'] },
        ],
      },
      {
        id: 'race', name: 'Pawn Race', skill: 'Take turns against the computer', piece: 'p', theme: 'gold', kind: 'race',
        rule: 'Take turns. The first pawn to reach the far edge wins. You also win if your opponent has no moves.',
        rounds: [
          { board: 'wpc5 wpf4 bpc6 bpe7', start: 'f4', goal: 'Race the dark pawns to the far edge.', hint: 'The pawn on the right has a clear path. Try pushing it.' },
          { board: 'wpc4 wpd5 wpb5 bpc6 bpd6 bpe7', start: 'd5', goal: 'Capture or push to create a path for a pawn.', hint: 'Push the left middle pawn up to the fifth row and look for a path.' },
          { board: 'wpa4 wpc5 wpe5 bpb6 bpd6 bpf5', start: 'c5', goal: 'Find a way through three dark pawns.', hint: 'Push the pawn on the far left to give your middle pawn room.' },
          { board: 'wpa5 wpc4 wpf4 bpa6 bpb6 bpd5 bpg6', start: 'a5', goal: 'Open a path for a pawn and reach the far edge first.', hint: 'Look for a capture that gets your far-left pawn around the blocker.' },
        ],
      },
    ],
  },
  {
    name: 'Tactical Tricks', description: 'Set pins, skewers, and surprise checks',
    quests: [
      {
        id: 'pin', name: 'Pin Patrol', skill: 'Hold a piece in front of its king', piece: 'b', theme: 'rose', kind: 'pin',
        rule: 'A piece pinned to its king has to stay in the line of attack. Leaving the line would put its king in check.',
        rounds: [
          { board: 'wka1 wra2 bne6 bke8', start: 'a2', targets: ['e6', 'e8'], goal: 'Use your rook to pin the marked knight to its king.', hint: 'Slide your rook into the same column as both dark pieces.', success: 'The knight has to stay put. A jump would expose its king to your rook.', answer: ['a2e2'] },
          { board: 'wkh1 wba4 bne4 bkg6', start: 'a4', targets: ['e4', 'g6'], goal: 'Use your bishop to pin the knight along a diagonal.', hint: 'Look for a diagonal from the dark king through the knight. Your bishop can enter it from below.', success: 'The knight is pinned to its king along your bishop’s diagonal.', answer: ['a4c2'] },
          { board: 'wka1 wqf2 bbd6 bkd8', start: 'f2', targets: ['d6', 'd8'], goal: 'Pin the marked bishop with your queen.', hint: 'Line up the queen, the bishop, and the dark king in the same column.', success: 'Moving the bishop off that line would expose the dark king to your queen.', answer: ['f2d2'] },
        ],
      },
      {
        id: 'skewer', name: 'Skewer Search', skill: 'Give check with a piece behind the king', piece: 'r', theme: 'gold', kind: 'skewer',
        rule: 'A skewer lines up two pieces. You attack the king first, and when it moves away you can reach the piece behind it.',
        rounds: [
          { board: 'wka1 wra2 bkd6 bqd8', start: 'a2', targets: ['d6', 'd8'], goal: 'Give check with your rook so the queen is behind the king.', hint: 'Slide to the column with the king and queen. Look along it from the bottom.', success: 'When the king moves away, the queen is in the rook’s path.', answer: ['a2d2'] },
          { board: 'wkh1 wba4 bke4 brg6', start: 'a4', targets: ['e4', 'g6'], goal: 'Skewer the king and rook with your bishop.', hint: 'Reach the diagonal that goes through both marked pieces.', success: 'Your bishop checks first. The rook sits behind the king on the same diagonal.', answer: ['a4c2'] },
          { board: 'wka1 wqc1 bke5 bnf6', start: 'c1', targets: ['e5', 'f6'], goal: 'Use your queen to skewer the marked king and knight.', hint: 'Slide up the column to the diagonal that points through the king and knight.', success: 'Your queen gives check along the diagonal. The knight is next on that line.', answer: ['c1c3'] },
        ],
      },
      {
        id: 'discover', name: 'Surprise Check', skill: 'Move a piece to open a teammate’s line', piece: 'n', theme: 'sky', kind: 'discover',
        rule: 'In a discovered check, one of your pieces moves aside and lets a teammate give check.',
        rounds: [
          { board: 'wka1 wre1 wne4 bke8', start: 'e4', line: 'e1', goal: 'Move the knight to uncover the rook’s check.', hint: 'The rook and king are in the same column. Jump the knight out of their way.', success: 'Your knight moved aside, and the rook’s line reached the king.', answer: ['e4c5'] },
          { board: 'wka1 wbb2 wpd4 bkg7', start: 'd4', line: 'b2', goal: 'Use a pawn move to uncover the bishop’s check.', hint: 'Trace the diagonal from the bishop to the king. Move the pawn off that diagonal.', success: 'Your pawn cleared the diagonal for the bishop.', answer: ['d4d5'] },
          { board: 'wkh1 wqb4 wbc4 bkf4', start: 'c4', line: 'b4', goal: 'Let your queen give check by moving the bishop aside.', hint: 'The queen’s path to the king runs straight across the row.', success: 'The bishop stepped aside, opening the queen’s line to the king.', answer: ['c4d5'] },
        ],
      },
    ],
  },
  {
    name: 'Endgame Explorer', description: 'Play two-move plans and spot draws',
    quests: [
      {
        id: 'breakthrough', name: 'Pawn Breakthrough', skill: 'Plan a safe promotion in two turns', piece: 'p', theme: 'mint', kind: 'breakthrough', turns: 2,
        rule: 'Find a path to promotion before the dark king can stop you. You have two white moves, with a dark move in between.',
        rounds: [
          { board: 'wkf6 wpe6 bkg8', start: 'e6', goal: 'Move your pawn twice and promote it safely.', hint: 'Your king guards the path. Take the first step with the pawn.', success: 'Your pawn reached the last row safely and became a new piece.', answer: ['e6e7'] },
          { board: 'wke5 wpg6 bpg7 bph7 bka8', start: 'g6', goal: 'Take the pawn on the outside column, then promote safely.', hint: 'The dark pawn straight ahead blocks the way. Capture diagonally to the right.', success: 'The diagonal capture opened a clear path to promotion.', answer: ['g6h7'] },
          { board: 'wkh4 wpa6 wpf6 bkg8', start: 'a6', goal: 'Choose the pawn that can promote safely in two turns.', hint: 'The dark king can reach one of your pawns. Push the one that is farther away.', success: 'Your pawn was out of the dark king’s reach and made it to the last row.', answer: ['a6a7'] },
        ],
      },
      {
        id: 'stalemate', name: 'Stalemate Spotter', skill: 'Find a draw with no legal moves', piece: 'k', theme: 'lavender', kind: 'stalemate',
        rule: 'Stalemate is a draw. The player to move has no legal moves, and their king is safe from check.',
        rounds: [
          { board: 'wkf7 wqg4 bkh8', start: 'g4', goal: 'Make a stalemate with your queen in one move.', hint: 'Cover the king’s nearby squares. Leave the king’s own square safe.', success: 'The dark king has nowhere to go and is out of check. That is stalemate.', answer: ['g4g6'] },
          { board: 'wkb6 wre7 bka8', start: 'e7', goal: 'Use your rook to stalemate the dark king in the corner.', hint: 'Your king covers the lower escape squares. Use the rook to cover the square beside the dark king.', success: 'Your rook closed the last escape square while the king stayed out of check.', answer: ['e7b7'] },
          { board: 'wkc6 wqe3 bka8 bpa7 wpa6', start: 'e3', goal: 'Make a stalemate. Check that both dark pieces have zero moves.', hint: 'The pawns block each other. Use your queen to cover the squares beside the dark king.', success: 'The pawn is blocked, and the king has no safe move. The position is a draw.', answer: ['e3b3'] },
        ],
      },
      {
        id: 'mate-two', name: 'Mate in Two', skill: 'Force checkmate in two turns', piece: 'q', theme: 'peach', kind: 'mate', turns: 2,
        rule: 'Plan a first move that lets you give checkmate on your next turn, wherever the dark king goes.',
        rounds: [
          { board: 'wkg1 wra3 wrb2 bkh8', start: 'a3', goal: 'Use your two rooks to force a ladder checkmate in two turns.', hint: 'Use one rook to take away the row below the dark king. Save the other rook for the check.', success: 'One rook covered the escape row and the other delivered checkmate.', answer: ['a3a7'] },
          { board: 'wkc6 wrd3 bka7', start: 'd3', goal: 'Force checkmate in two turns with a rook and king.', hint: 'Use the rook to take away the top row. Your king already covers squares to the right.', success: 'Your king covered the escape squares while the rook gave checkmate.', answer: ['d3d8'] },
          { board: 'wkf6 wqb3 bkh7', start: 'b3', goal: 'Force checkmate in two turns with your queen and king.', hint: 'Slide the queen up to the dark king’s row. Plan a different mate if it escapes down.', success: 'Your plan left you a checkmate even after the dark king moved.', answer: ['b3b7'] },
        ],
      },
    ],
  },
];

globalThis.QuestRules = (() => {
  function solves(quest, round, board, move) {
    const next = Chess.moveOn(board, move);
    const type = board[move.from][1];
    switch (quest.kind) {
      case 'capture': return Boolean(move.captured) && (!round.target || move.to === round.target);
      case 'safe': return Boolean(move.captured) && !Chess.attacked(next, move.to, 'b');
      case 'guard': return Chess.attacks(next, move.to, round.target);
      case 'escape': return type === (round.mustUse || 'k') && (!round.mustCapture || Boolean(move.captured));
      case 'fork': return round.targets.every(target => next[target]?.[0] === 'b' && Chess.attacks(next, move.to, target));
      case 'pin': {
        const [pinned, king] = round.targets;
        const opened = { ...next };
        delete opened[pinned];
        return Boolean(next[pinned]) && !Chess.inCheck(next, 'b') && Chess.attacks(next, move.to, pinned)
          && Chess.attacks(opened, move.to, king);
      }
      case 'skewer': {
        const [king, behind] = round.targets;
        const opened = { ...next };
        delete opened[king];
        return !Chess.attacks(next, move.to, behind) && Chess.attacks(next, move.to, king)
          && Chess.attacks(opened, move.to, behind) && Chess.legalMoves(next, 'b').length > 0;
      }
      case 'discover': return move.from === round.start && Chess.attacks(next, round.line, Chess.kingSquare(next, 'b'));
      case 'promote': return Boolean(move.promotion) && (!round.check || Chess.inCheck(next, 'b'));
      case 'breakthrough': return Boolean(move.promotion) && !Chess.attacked(next, move.to, 'b');
      case 'stalemate': return !Chess.inCheck(next, 'b') && Chess.legalMoves(next, 'b').length === 0;
      case 'mate': return Chess.mate(next, 'b');
      default: return false;
    }
  }

  function trailRoute(board, from, targets) {
    if (!targets.size) return [];
    const queue = [{ board, from, targets, route: [] }];
    const seen = new Set();
    for (let i = 0; i < queue.length; i++) {
      const entry = queue[i];
      const key = JSON.stringify([entry.from, [...entry.targets], Object.entries(entry.board).sort()]);
      if (seen.has(key)) continue;
      seen.add(key);
      for (const move of Chess.legalMoves(entry.board, 'w', entry.from)) {
        const left = new Set(entry.targets);
        left.delete(move.to);
        const route = [...entry.route, move];
        if (!left.size) return route;
        queue.push({ board: Chess.moveOn(entry.board, move), from: move.to, targets: left, route });
      }
    }
    return null;
  }

  function plan(quest, round, board, move, turnsRemaining) {
    if (solves(quest, round, board, move)) return { reply: null };
    if (turnsRemaining < 2) return null;

    const next = Chess.moveOn(board, move);
    const replies = Chess.legalMoves(next, 'b');
    if (!replies.length || !replies.every(reply => {
      const after = Chess.moveOn(next, reply);
      return Chess.legalMoves(after, 'w').some(finish => solves(quest, round, after, finish));
    })) return null;

    const reply = replies.find(candidate => candidate.captured) || replies[0];
    return { reply };
  }

  return { solves, trailRoute, plan };
})();
