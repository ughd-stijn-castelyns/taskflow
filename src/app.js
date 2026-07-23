// TaskFlow - application entry point
import { createApp } from './framework.js';
import { Board } from './components/Board.js';
import { Login } from './components/Login.js';

export function main() {
  const app = createApp('#root');

  // Render the login screen first
  app.route('/', () => Login());

  // The board is the main workspace
  app.route('/board/:id', (params) => Board(params.id));

  app.start();
}

main();

// Quick-add: create a task from the board toolbar
app.route('/board/:id/new', (params) => Board(params.id).openQuickAdd());
