import * as readline from 'readline';
import { generatePassword } from './generator';

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

/**
 * Prompts the user with a question and returns their answer
 * @param question - The question to ask the user
 * @returns Promise that resolves to the user's answer
 */
function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer: string) => {
      resolve(answer.trim());
    });
  });
}

/**
 * Converts y/n input to boolean, allows 'q' to quit
 * @param input - User input (y/n/q)
 * @returns boolean, null if 'q' was entered, or undefined if invalid
 */
function parseYesNo(input: string): boolean | null | undefined {
  const lower = input.toLowerCase();
  if (lower === 'q') {
    return null; // Signal to quit
  }
  if (lower === 'y' || lower === 'yes') {
    return true;
  }
  if (lower === 'n' || lower === 'no') {
    return false;
  }
  return undefined; // Invalid input
}

/**
 * Validates and parses a number input, allows 'q' to quit
 * @param input - User input
 * @returns number, null if 'q' was entered, or undefined if invalid
 */
function parseNumber(input: string): number | null | undefined {
  const lower = input.toLowerCase();
  if (lower === 'q') {
    return null; // Signal to quit
  }
  const num = parseInt(input, 10);
  if (isNaN(num)) {
    return undefined; // Signal invalid input
  }
  return num;
}

/**
 * Asks for password length with validation
 * @returns Promise that resolves to length or null if user quits
 */
async function askLength(): Promise<number | null> {
  while (true) {
    const answer = await askQuestion('Password length (4-64): ');
    const length = parseNumber(answer);
    
    if (length === null) {
      return null; // User wants to quit
    }
    
    if (length === undefined || length < 4 || length > 64) {
      console.log('Invalid input. Please enter a number between 4 and 64.');
      continue;
    }
    
    return length;
  }
}

/**
 * Asks a yes/no question with validation
 * @param question - The question to ask
 * @returns Promise that resolves to boolean or null if user quits
 */
async function askYesNo(question: string): Promise<boolean | null> {
  while (true) {
    const answer = await askQuestion(`${question} (y/n, or 'q' to quit): `);
    const result = parseYesNo(answer);
    
    if (result === null) {
      return null; // User wants to quit
    }
    
    if (result === undefined) {
      console.log('Invalid input. Please enter y, n, or q.');
      continue;
    }
    
    return result;
  }
}

/**
 * Main function to run the password generator
 */
async function main() {
  console.log('=== Password Generator ===\n');
  console.log("Type 'q' at any prompt to quit.\n");

  while (true) {
    try {
      // Ask for password length
      const length = await askLength();
      if (length === null) {
        break; // User wants to quit
      }

      // Ask for character set preferences
      const useUpper = await askYesNo('Include uppercase letters?');
      if (useUpper === null) break;

      const useLower = await askYesNo('Include lowercase letters?');
      if (useLower === null) break;

      const useNumbers = await askYesNo('Include numbers?');
      if (useNumbers === null) break;

      const useSymbols = await askYesNo('Include symbols?');
      if (useSymbols === null) break;

      // Generate the password
      const password = generatePassword({
        length,
        useUpper,
        useLower,
        useNumbers,
        useSymbols,
      });

      // Display the generated password
      console.log(`\nGenerated password: ${password}\n`);

      // Ask if user wants to generate another
      const generateAnother = await askYesNo('Generate another?');
      if (generateAnother === null || !generateAnother) {
        break; // User wants to quit or said no
      }

      console.log(); // Add blank line for readability
    } catch (error) {
      // Handle errors from password generation
      if (error instanceof Error) {
        console.log(`\nError: ${error.message}\n`);
      } else {
        console.log('\nAn unexpected error occurred.\n');
      }
    }
  }

  // Close the readline interface and exit
  console.log('\nGoodbye!');
  rl.close();
  process.exit(0);
}

// Start the program
main();

