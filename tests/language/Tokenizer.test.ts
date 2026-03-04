import Tokenizer from '../../src/language/Tokenizer';
import TokenType from '../../src/language/TokenType';

function tokenExpect(input: string, expected: { type: TokenType; value: string }[]) {
  const tokenizer = new Tokenizer(input);
  const results = tokenizer.readToEnd();

  expect(results.length).toBe(expected.length);
  for (let index = 0; index < expected.length; index++) {
    const token = results[index];
    const expectedToken = expected[index];

    expect(token.tokenType).toBe(expectedToken.type);
    expect(token.text).toBe(expectedToken.value);
  }
}

test('Identifier Token', () => {
  tokenExpect(
    "DECLARE SUB TESTFUNC (p)",
    [
      { type: TokenType.Identifier, value: "DECLARE" },
      { type: TokenType.Identifier, value: "SUB" },
      { type: TokenType.Identifier, value: "TESTFUNC" },
      { type: TokenType.OpenParentheses, value: "(" },
      { type: TokenType.Identifier, value: "p" },
      { type: TokenType.CloseParentheses, value: ")" },
    ]);
});

test('String Identifier Token', () => {
  tokenExpect(
    "DECLARE Var$",
    [
      { type: TokenType.Identifier, value: "DECLARE" },
      { type: TokenType.StringIdentifier, value: "Var$" }
    ]);
});

test('String Literal Token', () => {
  tokenExpect(
    "var$ = \"aaaa\"",
    [
      { type: TokenType.StringIdentifier, value: "var$" },
      { type: TokenType.Equals, value: "=" },
      { type: TokenType.String, value: "\"aaaa\"" },
    ]);
});
