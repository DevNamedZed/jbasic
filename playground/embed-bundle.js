"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/language/TokenType.ts
  var TokenType, TokenType_default;
  var init_TokenType = __esm({
    "src/language/TokenType.ts"() {
      "use strict";
      TokenType = /* @__PURE__ */ ((TokenType2) => {
        TokenType2["String"] = "String";
        TokenType2["Integer"] = "Integer";
        TokenType2["Float"] = "Float";
        TokenType2["Identifier"] = "Identifier";
        TokenType2["IntegerIdentifier"] = "IntegerIdentifier";
        TokenType2["LongIdentifier"] = "LongIdentifier";
        TokenType2["SingleIdentifier"] = "SingleIdentifier";
        TokenType2["DoubleIdentifier"] = "DoubleIdentifier";
        TokenType2["StringIdentifier"] = "StringIdentifier";
        TokenType2["Keyword"] = "Keyword";
        TokenType2["Equals"] = "Equals";
        TokenType2["LessThanGreaterThan"] = "LessThanGreaterThan";
        TokenType2["GreaterThan"] = "GreaterThan";
        TokenType2["GreaterThanEquals"] = "GreaterThanEquals";
        TokenType2["LessThan"] = "LessThan";
        TokenType2["LessThanEquals"] = "LessThanEquals";
        TokenType2["Plus"] = "Plus";
        TokenType2["Dash"] = "Dash";
        TokenType2["Star"] = "Star";
        TokenType2["ForwardSlash"] = "ForwardSlash";
        TokenType2["Caret"] = "Caret";
        TokenType2["Backslash"] = "Backslash";
        TokenType2["Dot"] = "Dot";
        TokenType2["OpenParentheses"] = "OpenParentheses";
        TokenType2["CloseParentheses"] = "CloseParentheses";
        TokenType2["Comma"] = "Comma";
        TokenType2["Semicolon"] = "Semicolon";
        TokenType2["Colon"] = "Colon";
        TokenType2["Hash"] = "Hash";
        TokenType2["NewLine"] = "NewLine";
        TokenType2["Remark"] = "Remark";
        TokenType2["Comment"] = "Comment";
        TokenType2["Error"] = "Error";
        return TokenType2;
      })(TokenType || {});
      TokenType_default = TokenType;
    }
  });

  // src/language/LinePosition.ts
  var LinePosition;
  var init_LinePosition = __esm({
    "src/language/LinePosition.ts"() {
      "use strict";
      LinePosition = class {
        constructor(lineNumber, lineOffset) {
          this.lineNumber = lineNumber;
          this.lineOffset = lineOffset;
        }
      };
    }
  });

  // src/language/Keywords.ts
  function lookupKeyword(name) {
    return KeywordMap.get(name.toUpperCase()) ?? null;
  }
  var Keyword, KeywordMap, Keywords_default;
  var init_Keywords = __esm({
    "src/language/Keywords.ts"() {
      "use strict";
      Keyword = /* @__PURE__ */ ((Keyword3) => {
        Keyword3["DOUBLE"] = "DOUBLE";
        Keyword3["INTEGER"] = "INTEGER";
        Keyword3["LONG"] = "LONG";
        Keyword3["SINGLE"] = "SINGLE";
        Keyword3["STRING"] = "STRING";
        Keyword3["AND"] = "AND";
        Keyword3["EQV"] = "EQV";
        Keyword3["IMP"] = "IMP";
        Keyword3["AS"] = "AS";
        Keyword3["CALL"] = "CALL";
        Keyword3["CALLS"] = "CALLS";
        Keyword3["CASE"] = "CASE";
        Keyword3["CONST"] = "CONST";
        Keyword3["DATA"] = "DATA";
        Keyword3["DECLARE"] = "DECLARE";
        Keyword3["DEF"] = "DEF";
        Keyword3["DEFINT"] = "DEFINT";
        Keyword3["DIM"] = "DIM";
        Keyword3["DO"] = "DO";
        Keyword3["ELSE"] = "ELSE";
        Keyword3["ELSEIF"] = "ELSEIF";
        Keyword3["END"] = "END";
        Keyword3["FOR"] = "FOR";
        Keyword3["FUNCTION"] = "FUNCTION";
        Keyword3["GOSUB"] = "GOSUB";
        Keyword3["GOTO"] = "GOTO";
        Keyword3["IF"] = "IF";
        Keyword3["INPUT"] = "INPUT";
        Keyword3["LET"] = "LET";
        Keyword3["LINE"] = "LINE";
        Keyword3["LOCATE"] = "LOCATE";
        Keyword3["LOOP"] = "LOOP";
        Keyword3["MOD"] = "MOD";
        Keyword3["NEXT"] = "NEXT";
        Keyword3["NOT"] = "NOT";
        Keyword3["ON"] = "ON";
        Keyword3["OR"] = "OR";
        Keyword3["PRINT"] = "PRINT";
        Keyword3["READ"] = "READ";
        Keyword3["REDIM"] = "REDIM";
        Keyword3["REM"] = "REM";
        Keyword3["RESTORE"] = "RESTORE";
        Keyword3["RETURN"] = "RETURN";
        Keyword3["SELECT"] = "SELECT";
        Keyword3["SHARED"] = "SHARED";
        Keyword3["STATIC"] = "STATIC";
        Keyword3["STEP"] = "STEP";
        Keyword3["SUB"] = "SUB";
        Keyword3["THEN"] = "THEN";
        Keyword3["TO"] = "TO";
        Keyword3["TYPE"] = "TYPE";
        Keyword3["UNTIL"] = "UNTIL";
        Keyword3["WEND"] = "WEND";
        Keyword3["WHILE"] = "WHILE";
        Keyword3["XOR"] = "XOR";
        Keyword3["CLEAR"] = "CLEAR";
        Keyword3["DRAW"] = "DRAW";
        Keyword3["FIELD"] = "FIELD";
        Keyword3["KILL"] = "KILL";
        Keyword3["LPRINT"] = "LPRINT";
        Keyword3["LSET"] = "LSET";
        Keyword3["NAME"] = "NAME";
        Keyword3["OPTION"] = "OPTION";
        Keyword3["RSET"] = "RSET";
        Keyword3["RUN"] = "RUN";
        Keyword3["SYSTEM"] = "SYSTEM";
        Keyword3["BEEP"] = "BEEP";
        Keyword3["CIRCLE"] = "CIRCLE";
        Keyword3["CLS"] = "CLS";
        Keyword3["CLOSE"] = "CLOSE";
        Keyword3["COLOR"] = "COLOR";
        Keyword3["COMMON"] = "COMMON";
        Keyword3["ERASE"] = "ERASE";
        Keyword3["ERROR"] = "ERROR";
        Keyword3["EXIT"] = "EXIT";
        Keyword3["GET"] = "GET";
        Keyword3["OPEN"] = "OPEN";
        Keyword3["PAINT"] = "PAINT";
        Keyword3["PALETTE"] = "PALETTE";
        Keyword3["PLAY"] = "PLAY";
        Keyword3["PRESET"] = "PRESET";
        Keyword3["PSET"] = "PSET";
        Keyword3["PUT"] = "PUT";
        Keyword3["RANDOMIZE"] = "RANDOMIZE";
        Keyword3["RESUME"] = "RESUME";
        Keyword3["SCREEN"] = "SCREEN";
        Keyword3["SLEEP"] = "SLEEP";
        Keyword3["SOUND"] = "SOUND";
        Keyword3["SWAP"] = "SWAP";
        Keyword3["VIEW"] = "VIEW";
        Keyword3["WIDTH"] = "WIDTH";
        Keyword3["WINDOW"] = "WINDOW";
        Keyword3["WRITE"] = "WRITE";
        return Keyword3;
      })(Keyword || {});
      KeywordMap = new Map(
        Object.values(Keyword).map((k) => [k, k])
      );
      Keywords_default = Keyword;
    }
  });

  // src/language/Token.ts
  var Token;
  var init_Token = __esm({
    "src/language/Token.ts"() {
      "use strict";
      init_TokenType();
      init_Keywords();
      Token = class {
        constructor(tokenType, input, sourceInfo) {
          this._text = null;
          this._keyword = null;
          this._keywordChecked = false;
          this.tokenType = tokenType;
          this.input = input;
          this.sourceInfo = sourceInfo;
        }
        get text() {
          if (this._text === null) {
            this._text = this.input.substr(this.sourceInfo.position, this.sourceInfo.length);
          }
          return this._text;
        }
        get keyword() {
          if (!this._keywordChecked) {
            this._keywordChecked = true;
            if (this.tokenType === TokenType_default.Identifier) {
              this._keyword = lookupKeyword(this.text);
              if (this._keyword !== null) {
                this.tokenType = TokenType_default.Keyword;
              }
            }
          }
          return this._keyword;
        }
      };
    }
  });

  // src/language/Chars.ts
  var LetterStartCharCode, LetterEndCharCode, NumberStartCharCode, NumberEndCharCode, SpaceCharCode, LineFeedCharCode, CarriageReturnCharCode, TabCharCode, Chars;
  var init_Chars = __esm({
    "src/language/Chars.ts"() {
      "use strict";
      LetterStartCharCode = "a".charCodeAt(0);
      LetterEndCharCode = "z".charCodeAt(0);
      NumberStartCharCode = "0".charCodeAt(0);
      NumberEndCharCode = "9".charCodeAt(0);
      SpaceCharCode = " ".charCodeAt(0);
      LineFeedCharCode = "\n".charCodeAt(0);
      CarriageReturnCharCode = "\r".charCodeAt(0);
      TabCharCode = "	".charCodeAt(0);
      Chars = class _Chars {
        static isAlphaNumeric(value) {
          return _Chars.isAlphabetChar(value) || _Chars.isNumberChar(value);
        }
        static isAlphabetChar(value) {
          const charCode = value.charCodeAt(0) | SpaceCharCode;
          return charCode >= LetterStartCharCode && charCode <= LetterEndCharCode;
        }
        static isNumberChar(value) {
          const charCode = value.charCodeAt(0);
          return charCode >= NumberStartCharCode && charCode <= NumberEndCharCode;
        }
        static isWhitespace(value) {
          const charCode = value.charCodeAt(0);
          return charCode === SpaceCharCode || charCode === LineFeedCharCode || charCode === CarriageReturnCharCode || charCode === TabCharCode;
        }
      };
    }
  });

  // src/language/SourceInfo.ts
  var SourceInfo;
  var init_SourceInfo = __esm({
    "src/language/SourceInfo.ts"() {
      "use strict";
      SourceInfo = class {
        constructor(startLine, endLine, position, length) {
          this.startLine = startLine;
          this.endLine = endLine;
          this.position = position;
          this.length = length;
        }
      };
    }
  });

  // src/language/Tokenizer.ts
  var Tokenizer;
  var init_Tokenizer = __esm({
    "src/language/Tokenizer.ts"() {
      "use strict";
      init_TokenType();
      init_LinePosition();
      init_Token();
      init_Chars();
      init_SourceInfo();
      Tokenizer = class {
        constructor(input) {
          this.char = "";
          this.input = input;
          this.position = -1;
          this.line = 0;
          this.linePosition = -1;
        }
        get currentChar() {
          return this.char;
        }
        nextChar() {
          const next = this.position + 1;
          if (next >= this.input.length) {
            return false;
          }
          const current = this.currentChar;
          if (current === "\n") {
            this.line++;
            this.linePosition = -1;
          }
          this.linePosition++;
          this.position++;
          this.char = this.input.charAt(next);
          return true;
        }
        peek() {
          const next = this.position + 1;
          return next >= this.input.length ? null : this.input.charAt(next);
        }
        readToEnd() {
          const tokens = [];
          let token = null;
          while ((token = this.nextToken()) != null) {
            tokens.push(token);
          }
          return tokens;
        }
        nextToken() {
          if (!this.nextChar()) {
            return null;
          }
          if (!this.skipWhiteSpace()) {
            return null;
          }
          const lineStart = this.createLinePosition();
          const currentChar = this.currentChar;
          const startPosition = this.position;
          let tokenType = TokenType_default.Error;
          let peekChar = null;
          let length = 1;
          switch (currentChar) {
            case "\n":
              tokenType = TokenType_default.NewLine;
              break;
            case "=":
              tokenType = TokenType_default.Equals;
              break;
            case "<":
              peekChar = this.peek();
              if (peekChar === "=") {
                length++;
                this.nextChar();
                tokenType = TokenType_default.LessThanEquals;
              } else if (peekChar === ">") {
                length++;
                this.nextChar();
                tokenType = TokenType_default.LessThanGreaterThan;
              } else {
                tokenType = TokenType_default.LessThan;
              }
              break;
            case ">":
              peekChar = this.peek();
              if (peekChar === "=") {
                length++;
                this.nextChar();
                tokenType = TokenType_default.GreaterThanEquals;
              } else {
                tokenType = TokenType_default.GreaterThan;
              }
              break;
            case "+":
              tokenType = TokenType_default.Plus;
              break;
            case "'":
              {
                const result = this.parseComment();
                length += result.length;
                tokenType = result.tokenType;
              }
              break;
            case "-":
              tokenType = TokenType_default.Dash;
              break;
            case "*":
              tokenType = TokenType_default.Star;
              break;
            case "/":
              tokenType = TokenType_default.ForwardSlash;
              break;
            case "\\":
              tokenType = TokenType_default.Backslash;
              break;
            case "^":
              tokenType = TokenType_default.Caret;
              break;
            case ")":
              tokenType = TokenType_default.CloseParentheses;
              break;
            case "(":
              tokenType = TokenType_default.OpenParentheses;
              break;
            case ",":
              tokenType = TokenType_default.Comma;
              break;
            case ";":
              tokenType = TokenType_default.Semicolon;
              break;
            case ":":
              tokenType = TokenType_default.Colon;
              break;
            case "#":
              tokenType = TokenType_default.Hash;
              break;
            case ".":
              {
                const peek = this.peek();
                if (peek !== null && Chars.isNumberChar(peek)) {
                  const result = this.parseNumber();
                  length = result.length;
                  tokenType = TokenType_default.Float;
                } else {
                  tokenType = TokenType_default.Dot;
                }
              }
              break;
            case '"':
              {
                const result = this.parseString();
                length = result.length;
                tokenType = result.tokenType;
              }
              break;
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
            case "8":
            case "9":
              {
                const result = this.parseNumber();
                length = result.length;
                tokenType = result.tokenType;
              }
              break;
            case "&":
              {
                const peek = this.peek();
                if (peek !== null && peek.toUpperCase() === "H") {
                  this.nextChar();
                  length++;
                  while (this.peek() !== null && /[0-9a-fA-F]/.test(this.peek())) {
                    this.nextChar();
                    length++;
                  }
                  if (this.peek() === "&") {
                    this.nextChar();
                    length++;
                  }
                  tokenType = TokenType_default.Integer;
                } else if (peek !== null && peek.toUpperCase() === "O") {
                  this.nextChar();
                  length++;
                  while (this.peek() !== null && /[0-7]/.test(this.peek())) {
                    this.nextChar();
                    length++;
                  }
                  tokenType = TokenType_default.Integer;
                } else {
                  tokenType = TokenType_default.Error;
                }
              }
              break;
            default:
              if (Chars.isAlphabetChar(currentChar)) {
                const result = this.parseIdentifier();
                length = result.length;
                tokenType = result.tokenType;
              }
              break;
          }
          return new Token(
            tokenType,
            this.input,
            new SourceInfo(lineStart, this.createLinePosition(), startPosition, length)
          );
        }
        skipWhiteSpace() {
          while (this.currentChar === " " || this.currentChar === "	" || this.currentChar === "\r") {
            if (!this.nextChar()) {
              return false;
            }
          }
          return true;
        }
        parseString() {
          let length = 1;
          while (this.nextChar()) {
            length++;
            if (this.currentChar === '"') {
              break;
            }
            if (this.currentChar === "\n") {
              break;
            }
          }
          return { tokenType: TokenType_default.String, length };
        }
        parseNumber() {
          let tokenType = TokenType_default.Integer;
          let length = 1;
          let done = false;
          while (!done && this.peek() !== null) {
            const peekChar = this.peek();
            switch (peekChar) {
              case ".":
                if (tokenType === TokenType_default.Float) {
                  done = true;
                } else {
                  tokenType = TokenType_default.Float;
                  this.nextChar();
                  length++;
                }
                break;
              case "0":
              case "1":
              case "2":
              case "3":
              case "4":
              case "5":
              case "6":
              case "7":
              case "8":
              case "9":
                this.nextChar();
                length++;
                break;
              default:
                done = true;
                break;
            }
          }
          if (tokenType === TokenType_default.Float && length === 1 && this.currentChar === ".") {
            tokenType = TokenType_default.Error;
          }
          const suffix = this.peek();
          if (suffix === "#" || suffix === "!" || suffix === "&" || suffix === "%") {
            this.nextChar();
            length++;
            if (suffix === "#" || suffix === "!") {
              tokenType = TokenType_default.Float;
            }
          }
          return { length, tokenType };
        }
        parseIdentifier() {
          let length = 1;
          let tokenType = TokenType_default.Identifier;
          while (Chars.isAlphaNumeric(this.peek() ?? "") && this.nextChar()) {
            length++;
          }
          const peek = this.peek();
          switch (peek) {
            case "%":
              this.nextChar();
              length++;
              tokenType = TokenType_default.IntegerIdentifier;
              break;
            case "&":
              this.nextChar();
              length++;
              tokenType = TokenType_default.LongIdentifier;
              break;
            case "!":
              this.nextChar();
              length++;
              tokenType = TokenType_default.SingleIdentifier;
              break;
            case "#":
              this.nextChar();
              length++;
              tokenType = TokenType_default.DoubleIdentifier;
              break;
            case "$":
              this.nextChar();
              length++;
              tokenType = TokenType_default.StringIdentifier;
              break;
          }
          return { length, tokenType };
        }
        parseComment() {
          let length = 1;
          while (this.peek() !== "\n" && this.peek() !== null && this.nextChar()) {
            length++;
          }
          return { tokenType: TokenType_default.Comment, length };
        }
        createLinePosition() {
          return new LinePosition(this.line, this.linePosition);
        }
      };
    }
  });

  // src/language/syntax/Syntax.ts
  var Syntax;
  var init_Syntax = __esm({
    "src/language/syntax/Syntax.ts"() {
      "use strict";
      Syntax = class {
        constructor(line) {
          this.line = line;
        }
      };
    }
  });

  // src/language/syntax/SyntaxType.ts
  var SyntaxType, SyntaxType_default;
  var init_SyntaxType = __esm({
    "src/language/syntax/SyntaxType.ts"() {
      "use strict";
      SyntaxType = /* @__PURE__ */ ((SyntaxType2) => {
        SyntaxType2["Module"] = "Module";
        SyntaxType2["Literal"] = "Literal";
        SyntaxType2["Variable"] = "Variable";
        SyntaxType2["BinaryExpression"] = "BinaryExpression";
        SyntaxType2["UnaryExpression"] = "UnaryExpression";
        SyntaxType2["CallExpression"] = "CallExpression";
        SyntaxType2["ArrayAccess"] = "ArrayAccess";
        SyntaxType2["MemberAccess"] = "MemberAccess";
        SyntaxType2["PrintStatement"] = "PrintStatement";
        SyntaxType2["LetStatement"] = "LetStatement";
        SyntaxType2["DimStatement"] = "DimStatement";
        SyntaxType2["IfStatement"] = "IfStatement";
        SyntaxType2["ForLoop"] = "ForLoop";
        SyntaxType2["Loop"] = "Loop";
        SyntaxType2["SelectCase"] = "SelectCase";
        SyntaxType2["Goto"] = "Goto";
        SyntaxType2["Gosub"] = "Gosub";
        SyntaxType2["Return"] = "Return";
        SyntaxType2["Call"] = "Call";
        SyntaxType2["Input"] = "Input";
        SyntaxType2["Data"] = "Data";
        SyntaxType2["Read"] = "Read";
        SyntaxType2["ClearScreen"] = "ClearScreen";
        SyntaxType2["End"] = "End";
        SyntaxType2["Label"] = "Label";
        SyntaxType2["SystemCommand"] = "SystemCommand";
        SyntaxType2["SubRoutine"] = "SubRoutine";
        SyntaxType2["Function"] = "Function";
        SyntaxType2["TypeDeclaration"] = "TypeDeclaration";
        SyntaxType2["TypeField"] = "TypeField";
        SyntaxType2["VariableDeclaration"] = "VariableDeclaration";
        SyntaxType2["OnGoto"] = "OnGoto";
        SyntaxType2["Write"] = "Write";
        SyntaxType2["DefFn"] = "DefFn";
        SyntaxType2["OnError"] = "OnError";
        SyntaxType2["Resume"] = "Resume";
        SyntaxType2["OpenFile"] = "OpenFile";
        SyntaxType2["CloseFile"] = "CloseFile";
        SyntaxType2["PrintFile"] = "PrintFile";
        SyntaxType2["InputFile"] = "InputFile";
        SyntaxType2["LineInputFile"] = "LineInputFile";
        return SyntaxType2;
      })(SyntaxType || {});
      SyntaxType_default = SyntaxType;
    }
  });

  // src/language/syntax/ModuleDeclaration.ts
  var ModuleDeclaration;
  var init_ModuleDeclaration = __esm({
    "src/language/syntax/ModuleDeclaration.ts"() {
      "use strict";
      init_Syntax();
      init_SyntaxType();
      ModuleDeclaration = class extends Syntax {
        constructor(statements, subRoutines, functions, types, line) {
          super(line);
          this.statements = statements;
          this.subRoutines = subRoutines;
          this.functions = functions;
          this.types = types;
        }
        get syntaxType() {
          return SyntaxType_default.Module;
        }
      };
    }
  });

  // src/language/syntax/SubRoutineDeclaration.ts
  var SubRoutineDeclaration;
  var init_SubRoutineDeclaration = __esm({
    "src/language/syntax/SubRoutineDeclaration.ts"() {
      "use strict";
      init_Syntax();
      init_SyntaxType();
      SubRoutineDeclaration = class extends Syntax {
        constructor(name, parameters, statements, line) {
          super(line);
          this.name = name;
          this.parameters = parameters;
          this.statements = statements;
        }
        get syntaxType() {
          return SyntaxType_default.SubRoutine;
        }
      };
    }
  });

  // src/language/syntax/FunctionDeclaration.ts
  var FunctionDeclaration;
  var init_FunctionDeclaration = __esm({
    "src/language/syntax/FunctionDeclaration.ts"() {
      "use strict";
      init_Syntax();
      init_SyntaxType();
      FunctionDeclaration = class extends Syntax {
        constructor(name, parameters, statements, line) {
          super(line);
          this.name = name;
          this.parameters = parameters;
          this.statements = statements;
        }
        get syntaxType() {
          return SyntaxType_default.Function;
        }
      };
    }
  });

  // src/language/syntax/TypeDeclaration.ts
  var TypeDeclaration;
  var init_TypeDeclaration = __esm({
    "src/language/syntax/TypeDeclaration.ts"() {
      "use strict";
      init_Syntax();
      init_SyntaxType();
      TypeDeclaration = class extends Syntax {
        constructor(name, fields, line) {
          super(line);
          this.name = name;
          this.fields = fields;
        }
        get syntaxType() {
          return SyntaxType_default.TypeDeclaration;
        }
      };
    }
  });

  // src/language/syntax/TypeFieldDeclaration.ts
  var TypeFieldDeclaration;
  var init_TypeFieldDeclaration = __esm({
    "src/language/syntax/TypeFieldDeclaration.ts"() {
      "use strict";
      init_Syntax();
      init_SyntaxType();
      TypeFieldDeclaration = class extends Syntax {
        constructor(name, typeName, line) {
          super(line);
          this.name = name;
          this.typeName = typeName;
        }
        get syntaxType() {
          return SyntaxType_default.TypeField;
        }
      };
    }
  });

  // src/language/syntax/VariableDeclaration.ts
  var VariableDeclaration;
  var init_VariableDeclaration = __esm({
    "src/language/syntax/VariableDeclaration.ts"() {
      "use strict";
      init_Syntax();
      init_SyntaxType();
      VariableDeclaration = class extends Syntax {
        constructor(name, typeName, line) {
          super(line);
          this.name = name;
          this.typeName = typeName;
        }
        get syntaxType() {
          return SyntaxType_default.VariableDeclaration;
        }
      };
    }
  });

  // src/language/syntax/Statement.ts
  var Statement;
  var init_Statement = __esm({
    "src/language/syntax/Statement.ts"() {
      "use strict";
      init_Syntax();
      Statement = class extends Syntax {
      };
    }
  });

  // src/language/syntax/PrintStatement.ts
  var PrintStatement;
  var init_PrintStatement = __esm({
    "src/language/syntax/PrintStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      PrintStatement = class extends Statement {
        constructor(expressions, newline, line, formatString = null) {
          super(line);
          this.expressions = expressions;
          this.newline = newline;
          this.formatString = formatString;
        }
        get syntaxType() {
          return SyntaxType_default.PrintStatement;
        }
      };
    }
  });

  // src/language/syntax/LetStatement.ts
  var LetStatement;
  var init_LetStatement = __esm({
    "src/language/syntax/LetStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      LetStatement = class extends Statement {
        constructor(variableName, arrayIndices, value, line) {
          super(line);
          this.isConst = false;
          this.variableName = variableName;
          this.arrayIndices = arrayIndices;
          this.value = value;
        }
        get syntaxType() {
          return SyntaxType_default.LetStatement;
        }
      };
    }
  });

  // src/language/syntax/DimStatement.ts
  var DimStatement;
  var init_DimStatement = __esm({
    "src/language/syntax/DimStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      DimStatement = class extends Statement {
        constructor(name, dimensions, typeName, isShared, line, lowerBounds) {
          super(line);
          this.isStatic = false;
          this.isRedim = false;
          this.name = name;
          this.dimensions = dimensions;
          this.lowerBounds = lowerBounds ?? dimensions.map(() => null);
          this.typeName = typeName;
          this.isShared = isShared;
        }
        get syntaxType() {
          return SyntaxType_default.DimStatement;
        }
      };
    }
  });

  // src/language/syntax/IfStatement.ts
  var IfStatement;
  var init_IfStatement = __esm({
    "src/language/syntax/IfStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      IfStatement = class extends Statement {
        constructor(condition, thenStatements, elseIfClauses, elseStatements, line) {
          super(line);
          this.condition = condition;
          this.thenStatements = thenStatements;
          this.elseIfClauses = elseIfClauses;
          this.elseStatements = elseStatements;
        }
        get syntaxType() {
          return SyntaxType_default.IfStatement;
        }
      };
    }
  });

  // src/language/syntax/SelectStatement.ts
  var SelectStatement;
  var init_SelectStatement = __esm({
    "src/language/syntax/SelectStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      SelectStatement = class extends Statement {
        constructor(expression, cases, line) {
          super(line);
          this.expression = expression;
          this.cases = cases;
        }
        get syntaxType() {
          return SyntaxType_default.SelectCase;
        }
      };
    }
  });

  // src/language/syntax/ForLoopStatement.ts
  var ForLoopStatement;
  var init_ForLoopStatement = __esm({
    "src/language/syntax/ForLoopStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      ForLoopStatement = class extends Statement {
        constructor(variable, start, end, step, statements, line) {
          super(line);
          this.variable = variable;
          this.start = start;
          this.end = end;
          this.step = step;
          this.statements = statements;
        }
        get syntaxType() {
          return SyntaxType_default.ForLoop;
        }
      };
    }
  });

  // src/language/syntax/LoopStatement.ts
  var LoopStatement;
  var init_LoopStatement = __esm({
    "src/language/syntax/LoopStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      LoopStatement = class extends Statement {
        constructor(loopType, condition, statements, line) {
          super(line);
          this.loopType = loopType;
          this.condition = condition;
          this.statements = statements;
        }
        get syntaxType() {
          return SyntaxType_default.Loop;
        }
      };
    }
  });

  // src/language/syntax/LoopStatementType.ts
  var LoopStatementType, LoopStatementType_default;
  var init_LoopStatementType = __esm({
    "src/language/syntax/LoopStatementType.ts"() {
      "use strict";
      LoopStatementType = /* @__PURE__ */ ((LoopStatementType2) => {
        LoopStatementType2["While"] = "While";
        LoopStatementType2["DoUntil"] = "DoUntil";
        LoopStatementType2["DoWhile"] = "DoWhile";
        LoopStatementType2["LoopUntil"] = "LoopUntil";
        LoopStatementType2["LoopWhile"] = "LoopWhile";
        return LoopStatementType2;
      })(LoopStatementType || {});
      LoopStatementType_default = LoopStatementType;
    }
  });

  // src/language/syntax/GotoStatement.ts
  var GotoStatement;
  var init_GotoStatement = __esm({
    "src/language/syntax/GotoStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      GotoStatement = class extends Statement {
        constructor(target, line) {
          super(line);
          this.target = target;
        }
        get syntaxType() {
          return SyntaxType_default.Goto;
        }
      };
    }
  });

  // src/language/syntax/GosubStatement.ts
  var GosubStatement;
  var init_GosubStatement = __esm({
    "src/language/syntax/GosubStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      GosubStatement = class extends Statement {
        constructor(target, line) {
          super(line);
          this.target = target;
        }
        get syntaxType() {
          return SyntaxType_default.Gosub;
        }
      };
    }
  });

  // src/language/syntax/ReturnStatement.ts
  var ReturnStatement;
  var init_ReturnStatement = __esm({
    "src/language/syntax/ReturnStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      ReturnStatement = class extends Statement {
        constructor(line) {
          super(line);
        }
        get syntaxType() {
          return SyntaxType_default.Return;
        }
      };
    }
  });

  // src/language/syntax/CallStatement.ts
  var CallStatement;
  var init_CallStatement = __esm({
    "src/language/syntax/CallStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      CallStatement = class extends Statement {
        constructor(name, args, line) {
          super(line);
          this.name = name;
          this.args = args;
        }
        get syntaxType() {
          return SyntaxType_default.Call;
        }
      };
    }
  });

  // src/language/syntax/InputStatement.ts
  var InputStatement;
  var init_InputStatement = __esm({
    "src/language/syntax/InputStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      InputStatement = class extends Statement {
        constructor(prompt, variables, line, isLineInput = false, suppressQuestion = false) {
          super(line);
          this.prompt = prompt;
          this.variables = variables;
          this.isLineInput = isLineInput;
          this.suppressQuestion = suppressQuestion;
        }
        get syntaxType() {
          return SyntaxType_default.Input;
        }
      };
    }
  });

  // src/language/syntax/DataStatement.ts
  var DataStatement;
  var init_DataStatement = __esm({
    "src/language/syntax/DataStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      DataStatement = class extends Statement {
        constructor(values, line) {
          super(line);
          this.values = values;
        }
        get syntaxType() {
          return SyntaxType_default.Data;
        }
      };
    }
  });

  // src/language/syntax/ReadStatement.ts
  var ReadStatement;
  var init_ReadStatement = __esm({
    "src/language/syntax/ReadStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      ReadStatement = class extends Statement {
        constructor(variables, line, targets) {
          super(line);
          this.variables = variables;
          this.targets = targets ?? variables.map((v) => ({ name: v }));
        }
        get syntaxType() {
          return SyntaxType_default.Read;
        }
      };
    }
  });

  // src/language/syntax/EndStatement.ts
  var EndStatement;
  var init_EndStatement = __esm({
    "src/language/syntax/EndStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      EndStatement = class extends Statement {
        constructor(line) {
          super(line);
        }
        get syntaxType() {
          return SyntaxType_default.End;
        }
      };
    }
  });

  // src/language/syntax/ClearScreenStatement.ts
  var ClearScreenStatement;
  var init_ClearScreenStatement = __esm({
    "src/language/syntax/ClearScreenStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      ClearScreenStatement = class extends Statement {
        constructor(line, mode) {
          super(line);
          this.mode = mode;
        }
        get syntaxType() {
          return SyntaxType_default.ClearScreen;
        }
      };
    }
  });

  // src/language/syntax/LabelStatement.ts
  var LabelStatement;
  var init_LabelStatement = __esm({
    "src/language/syntax/LabelStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      LabelStatement = class extends Statement {
        constructor(label, line) {
          super(line);
          this.label = label;
        }
        get syntaxType() {
          return SyntaxType_default.Label;
        }
      };
    }
  });

  // src/language/syntax/SystemCommand.ts
  var SystemCommand;
  var init_SystemCommand = __esm({
    "src/language/syntax/SystemCommand.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      SystemCommand = class extends Statement {
        constructor(commandType, args, line) {
          super(line);
          this.commandType = commandType;
          this.args = args;
        }
        get syntaxType() {
          return SyntaxType_default.SystemCommand;
        }
      };
    }
  });

  // src/language/syntax/SystemCommandType.ts
  var SystemCommandType, SystemCommandType_default;
  var init_SystemCommandType = __esm({
    "src/language/syntax/SystemCommandType.ts"() {
      "use strict";
      SystemCommandType = /* @__PURE__ */ ((SystemCommandType2) => {
        SystemCommandType2["Screen"] = "Screen";
        SystemCommandType2["Color"] = "Color";
        SystemCommandType2["Locate"] = "Locate";
        SystemCommandType2["Line"] = "Line";
        SystemCommandType2["Circle"] = "Circle";
        SystemCommandType2["Paint"] = "Paint";
        SystemCommandType2["Pset"] = "Pset";
        SystemCommandType2["Palette"] = "Palette";
        SystemCommandType2["Sound"] = "Sound";
        SystemCommandType2["Play"] = "Play";
        SystemCommandType2["Beep"] = "Beep";
        SystemCommandType2["Width"] = "Width";
        SystemCommandType2["View"] = "View";
        SystemCommandType2["Window"] = "Window";
        SystemCommandType2["Get"] = "Get";
        SystemCommandType2["Put"] = "Put";
        SystemCommandType2["Write"] = "Write";
        SystemCommandType2["Sleep"] = "Sleep";
        SystemCommandType2["Randomize"] = "Randomize";
        SystemCommandType2["Poke"] = "Poke";
        SystemCommandType2["Preset"] = "Preset";
        return SystemCommandType2;
      })(SystemCommandType || {});
      SystemCommandType_default = SystemCommandType;
    }
  });

  // src/language/syntax/Expression.ts
  var Expression;
  var init_Expression = __esm({
    "src/language/syntax/Expression.ts"() {
      "use strict";
      init_Syntax();
      Expression = class extends Syntax {
      };
    }
  });

  // src/language/syntax/LiteralExpression.ts
  var LiteralExpression;
  var init_LiteralExpression = __esm({
    "src/language/syntax/LiteralExpression.ts"() {
      "use strict";
      init_Expression();
      init_SyntaxType();
      LiteralExpression = class extends Expression {
        constructor(value, line) {
          super(line);
          this.value = value;
        }
        get syntaxType() {
          return SyntaxType_default.Literal;
        }
      };
    }
  });

  // src/language/syntax/VariableExpression.ts
  var VariableExpression;
  var init_VariableExpression = __esm({
    "src/language/syntax/VariableExpression.ts"() {
      "use strict";
      init_Expression();
      init_SyntaxType();
      VariableExpression = class extends Expression {
        constructor(name, line) {
          super(line);
          this.name = name;
        }
        get syntaxType() {
          return SyntaxType_default.Variable;
        }
      };
    }
  });

  // src/language/syntax/BinaryExpression.ts
  var BinaryExpression;
  var init_BinaryExpression = __esm({
    "src/language/syntax/BinaryExpression.ts"() {
      "use strict";
      init_Expression();
      init_SyntaxType();
      BinaryExpression = class extends Expression {
        constructor(left, right, operator, line) {
          super(line);
          this.left = left;
          this.right = right;
          this.operator = operator;
        }
        get syntaxType() {
          return SyntaxType_default.BinaryExpression;
        }
      };
    }
  });

  // src/language/syntax/BinaryOperationType.ts
  var BinaryOperationType, BinaryOperationType_default;
  var init_BinaryOperationType = __esm({
    "src/language/syntax/BinaryOperationType.ts"() {
      "use strict";
      BinaryOperationType = /* @__PURE__ */ ((BinaryOperationType2) => {
        BinaryOperationType2["Add"] = "Add";
        BinaryOperationType2["Subtract"] = "Subtract";
        BinaryOperationType2["Multiply"] = "Multiply";
        BinaryOperationType2["Divide"] = "Divide";
        BinaryOperationType2["IntegerDivide"] = "IntegerDivide";
        BinaryOperationType2["Modulo"] = "Modulo";
        BinaryOperationType2["Exponent"] = "Exponent";
        BinaryOperationType2["Equal"] = "Equal";
        BinaryOperationType2["NotEqual"] = "NotEqual";
        BinaryOperationType2["LessThan"] = "LessThan";
        BinaryOperationType2["LessThanOrEqual"] = "LessThanOrEqual";
        BinaryOperationType2["GreaterThan"] = "GreaterThan";
        BinaryOperationType2["GreaterThanOrEqual"] = "GreaterThanOrEqual";
        BinaryOperationType2["And"] = "And";
        BinaryOperationType2["Or"] = "Or";
        BinaryOperationType2["Xor"] = "Xor";
        BinaryOperationType2["Eqv"] = "Eqv";
        BinaryOperationType2["Imp"] = "Imp";
        BinaryOperationType2["StringConcat"] = "StringConcat";
        return BinaryOperationType2;
      })(BinaryOperationType || {});
      BinaryOperationType_default = BinaryOperationType;
    }
  });

  // src/language/syntax/UnaryExpression.ts
  var UnaryExpression;
  var init_UnaryExpression = __esm({
    "src/language/syntax/UnaryExpression.ts"() {
      "use strict";
      init_Expression();
      init_SyntaxType();
      UnaryExpression = class extends Expression {
        constructor(operator, operand, line) {
          super(line);
          this.operator = operator;
          this.operand = operand;
        }
        get syntaxType() {
          return SyntaxType_default.UnaryExpression;
        }
      };
    }
  });

  // src/language/syntax/CallExpression.ts
  var CallExpression;
  var init_CallExpression = __esm({
    "src/language/syntax/CallExpression.ts"() {
      "use strict";
      init_Expression();
      init_SyntaxType();
      CallExpression = class extends Expression {
        // for array element field access: arr(i).field
        constructor(name, args, line, field) {
          super(line);
          this.name = name;
          this.args = args;
          this.field = field;
        }
        get syntaxType() {
          return SyntaxType_default.CallExpression;
        }
      };
    }
  });

  // src/language/syntax/OnGotoStatement.ts
  var OnGotoStatement;
  var init_OnGotoStatement = __esm({
    "src/language/syntax/OnGotoStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      OnGotoStatement = class extends Statement {
        constructor(expression, targets, isGosub, line) {
          super(line);
          this.expression = expression;
          this.targets = targets;
          this.isGosub = isGosub;
        }
        get syntaxType() {
          return SyntaxType_default.OnGoto;
        }
      };
    }
  });

  // src/language/syntax/WriteStatement.ts
  var WriteStatement;
  var init_WriteStatement = __esm({
    "src/language/syntax/WriteStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      WriteStatement = class extends Statement {
        constructor(expressions, line, fileNumber) {
          super(line);
          this.expressions = expressions;
          this.fileNumber = fileNumber ?? null;
        }
        get syntaxType() {
          return SyntaxType_default.Write;
        }
      };
    }
  });

  // src/language/syntax/DefFnStatement.ts
  var DefFnStatement;
  var init_DefFnStatement = __esm({
    "src/language/syntax/DefFnStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      DefFnStatement = class extends Statement {
        constructor(name, parameters, body, line) {
          super(line);
          this.name = name;
          this.parameters = parameters;
          this.body = body;
        }
        get syntaxType() {
          return SyntaxType_default.DefFn;
        }
      };
    }
  });

  // src/language/syntax/OnErrorStatement.ts
  var OnErrorStatement;
  var init_OnErrorStatement = __esm({
    "src/language/syntax/OnErrorStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      OnErrorStatement = class extends Statement {
        // label or line number, or 0 to disable
        constructor(target, line) {
          super(line);
          this.target = target;
        }
        get syntaxType() {
          return SyntaxType_default.OnError;
        }
      };
    }
  });

  // src/language/syntax/ResumeStatement.ts
  var ResumeStatement;
  var init_ResumeStatement = __esm({
    "src/language/syntax/ResumeStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      ResumeStatement = class extends Statement {
        // for 'label' mode
        constructor(mode, target, line) {
          super(line);
          this.mode = mode;
          this.target = target;
        }
        get syntaxType() {
          return SyntaxType_default.Resume;
        }
      };
    }
  });

  // src/language/syntax/OpenFileStatement.ts
  var OpenFileStatement;
  var init_OpenFileStatement = __esm({
    "src/language/syntax/OpenFileStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      OpenFileStatement = class extends Statement {
        constructor(fileName, mode, fileNumber, line, recordLength = null) {
          super(line);
          this.fileName = fileName;
          this.mode = mode;
          this.fileNumber = fileNumber;
          this.recordLength = recordLength;
        }
        get syntaxType() {
          return SyntaxType_default.OpenFile;
        }
      };
    }
  });

  // src/language/syntax/CloseFileStatement.ts
  var CloseFileStatement;
  var init_CloseFileStatement = __esm({
    "src/language/syntax/CloseFileStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      CloseFileStatement = class extends Statement {
        constructor(fileNumbers, line) {
          super(line);
          this.fileNumbers = fileNumbers;
        }
        get syntaxType() {
          return SyntaxType_default.CloseFile;
        }
      };
    }
  });

  // src/language/syntax/PrintFileStatement.ts
  var PrintFileStatement;
  var init_PrintFileStatement = __esm({
    "src/language/syntax/PrintFileStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      PrintFileStatement = class extends Statement {
        constructor(fileNumber, expressions, line, formatString) {
          super(line);
          this.fileNumber = fileNumber;
          this.expressions = expressions;
          this.formatString = formatString ?? null;
        }
        get syntaxType() {
          return SyntaxType_default.PrintFile;
        }
      };
    }
  });

  // src/language/syntax/InputFileStatement.ts
  var InputFileStatement;
  var init_InputFileStatement = __esm({
    "src/language/syntax/InputFileStatement.ts"() {
      "use strict";
      init_Statement();
      init_SyntaxType();
      InputFileStatement = class extends Statement {
        constructor(fileNumber, variables, isLineInput, line) {
          super(line);
          this.fileNumber = fileNumber;
          this.variables = variables;
          this.isLineInput = isLineInput;
        }
        get syntaxType() {
          return this.isLineInput ? SyntaxType_default.LineInputFile : SyntaxType_default.InputFile;
        }
      };
    }
  });

  // src/language/Parser.ts
  var Parser_exports = {};
  __export(Parser_exports, {
    ParseError: () => ParseError,
    default: () => Parser
  });
  var SYSTEM_COMMANDS, Parser, ParseError;
  var init_Parser = __esm({
    "src/language/Parser.ts"() {
      "use strict";
      init_Tokenizer();
      init_TokenType();
      init_Keywords();
      init_ModuleDeclaration();
      init_SubRoutineDeclaration();
      init_FunctionDeclaration();
      init_TypeDeclaration();
      init_TypeFieldDeclaration();
      init_VariableDeclaration();
      init_PrintStatement();
      init_LetStatement();
      init_DimStatement();
      init_IfStatement();
      init_SelectStatement();
      init_ForLoopStatement();
      init_LoopStatement();
      init_LoopStatementType();
      init_GotoStatement();
      init_GosubStatement();
      init_ReturnStatement();
      init_CallStatement();
      init_InputStatement();
      init_DataStatement();
      init_ReadStatement();
      init_EndStatement();
      init_ClearScreenStatement();
      init_LabelStatement();
      init_SystemCommand();
      init_SystemCommandType();
      init_LiteralExpression();
      init_VariableExpression();
      init_BinaryExpression();
      init_BinaryOperationType();
      init_UnaryExpression();
      init_CallExpression();
      init_OnGotoStatement();
      init_WriteStatement();
      init_DefFnStatement();
      init_OnErrorStatement();
      init_ResumeStatement();
      init_OpenFileStatement();
      init_CloseFileStatement();
      init_PrintFileStatement();
      init_InputFileStatement();
      SYSTEM_COMMANDS = /* @__PURE__ */ new Map([
        ["SCREEN", SystemCommandType_default.Screen],
        ["COLOR", SystemCommandType_default.Color],
        ["LOCATE", SystemCommandType_default.Locate],
        ["CIRCLE", SystemCommandType_default.Circle],
        ["PAINT", SystemCommandType_default.Paint],
        ["PSET", SystemCommandType_default.Pset],
        ["PALETTE", SystemCommandType_default.Palette],
        ["SOUND", SystemCommandType_default.Sound],
        ["PLAY", SystemCommandType_default.Play],
        ["BEEP", SystemCommandType_default.Beep],
        ["WIDTH", SystemCommandType_default.Width],
        ["VIEW", SystemCommandType_default.View],
        ["WINDOW", SystemCommandType_default.Window],
        ["SLEEP", SystemCommandType_default.Sleep],
        ["RANDOMIZE", SystemCommandType_default.Randomize],
        ["POKE", SystemCommandType_default.Poke]
      ]);
      Parser = class {
        constructor(input) {
          this.currentToken = null;
          this.tokens = [];
          this.pos = -1;
          this.tokenizer = new Tokenizer(input);
          this.tokens = this.tokenizer.readToEnd();
        }
        parse() {
          const statements = [];
          const subRoutines = [];
          const functions = [];
          const types = [];
          this.skipNewlines();
          while (this.nextToken()) {
            if (!this.currentToken) break;
            const tt = this.currentToken.tokenType;
            if (tt === TokenType_default.NewLine) {
              this.skipNewlines();
              continue;
            }
            if (tt === TokenType_default.Comment || tt === TokenType_default.Remark) {
              const meta = this.checkMetacommand(this.currentToken.text);
              if (meta) {
                statements.push(meta);
              }
              this.skipToEndOfLine();
              continue;
            }
            if (tt === TokenType_default.Keyword && this.currentToken.keyword === Keywords_default.REM) {
              const meta = this.checkRemMetacommand();
              if (meta) {
                statements.push(meta);
              }
              this.skipToEndOfLine();
              continue;
            }
            if (tt === TokenType_default.Keyword) {
              const kw = this.currentToken.keyword;
              if (this.peekToken()?.tokenType === TokenType_default.Equals) {
                statements.push(this.parseIdentifierStatement());
                continue;
              }
              if (kw === Keywords_default.SUB) {
                subRoutines.push(this.parseSub());
                continue;
              }
              if (kw === Keywords_default.FUNCTION) {
                functions.push(this.parseFunction());
                continue;
              }
              if (kw === Keywords_default.TYPE) {
                types.push(this.parseType());
                continue;
              }
              if (kw === Keywords_default.DECLARE) {
                this.parseDeclare();
                continue;
              }
              this.pushStmts(statements, this.parseKeywordStatement());
              continue;
            }
            if (tt === TokenType_default.Integer) {
              const lineNum = parseInt(this.currentToken.text, 10);
              const line = this.currentLine();
              statements.push(new LabelStatement(lineNum, line));
              if (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine) {
                this.nextToken();
                if (this.currentToken.tokenType === TokenType_default.Keyword) {
                  this.pushStmts(statements, this.parseKeywordStatement());
                } else if (this.isIdentifier(this.currentToken)) {
                  statements.push(this.parseIdentifierStatement());
                }
              }
              continue;
            }
            if (this.isIdentifier(this.currentToken)) {
              if (this.peekToken()?.tokenType === TokenType_default.Colon) {
                const labelName = this.currentToken.text;
                const labelLine = this.currentLine();
                this.nextToken();
                statements.push(new LabelStatement(labelName, labelLine));
                continue;
              }
              statements.push(this.parseIdentifierStatement());
              continue;
            }
            if (tt === TokenType_default.Error && this.currentToken.text === "?") {
              statements.push(this.parsePrint());
              continue;
            }
            continue;
          }
          return new ModuleDeclaration(statements, subRoutines, functions, types, 0);
        }
        // ── Statement Parsing ──────────────────────────────────────
        pushStmts(stmts, result) {
          if (Array.isArray(result)) {
            stmts.push(...result);
          } else {
            stmts.push(result);
          }
        }
        parseKeywordStatement() {
          const token = this.currentToken;
          const kw = token.keyword;
          switch (kw) {
            case Keywords_default.PRINT:
              return this.parsePrint();
            case Keywords_default.LET:
              return this.parseLet();
            case Keywords_default.IF:
              return this.parseIf();
            case Keywords_default.FOR:
              return this.parseFor();
            case Keywords_default.DO:
              return this.parseDo();
            case Keywords_default.WHILE:
              return this.parseWhile();
            case Keywords_default.SELECT:
              return this.parseSelect();
            case Keywords_default.DIM:
              return this.parseDim(false);
            case Keywords_default.REDIM: {
              const stmts = this.parseDim(false);
              for (const s of stmts) s.isRedim = true;
              return stmts;
            }
            case Keywords_default.GOTO:
              return this.parseGoto();
            case Keywords_default.GOSUB:
              return this.parseGosub();
            case Keywords_default.RETURN:
              return new ReturnStatement(this.currentLine());
            case Keywords_default.END:
              return this.parseEnd();
            case Keywords_default.INPUT:
              return this.parseInput();
            case Keywords_default.DATA:
              return this.parseData();
            case Keywords_default.READ:
              return this.parseRead();
            case Keywords_default.CLS: {
              let clsMode;
              const clsNext = this.peekToken();
              if (clsNext && clsNext.tokenType !== TokenType_default.NewLine && clsNext.tokenType !== TokenType_default.Colon && clsNext.tokenType !== TokenType_default.Comment) {
                clsMode = this.parseExpression();
              }
              return new ClearScreenStatement(this.currentLine(), clsMode);
            }
            case Keywords_default.CALL:
              return this.parseCall();
            case Keywords_default.CONST:
              return this.parseConst();
            case Keywords_default.DEF:
              return this.parseDef();
            case Keywords_default.STATIC:
              return this.parseStatic();
            case Keywords_default.SHARED:
              return this.parseDim(true);
            case Keywords_default.COMMON:
              return this.parseDim(true);
            case Keywords_default.ERASE:
              return this.parseErase();
            case Keywords_default.ERROR: {
              const expr = this.parseExpression();
              return new CallStatement("__ERROR__", [expr], this.currentLine());
            }
            case Keywords_default.NAME: {
              const oldExpr = this.parseExpression();
              this.expectKeyword(Keywords_default.AS);
              const newExpr = this.parseExpression();
              return new CallStatement("__NAME__", [oldExpr, newExpr], this.currentLine());
            }
            case Keywords_default.DRAW: {
              const expr = this.parseExpression();
              return new CallStatement("__DRAW__", [expr], this.currentLine());
            }
            case Keywords_default.KILL: {
              const expr = this.parseExpression();
              return new CallStatement("__KILL__", [expr], this.currentLine());
            }
            case Keywords_default.LPRINT:
              return this.parsePrint();
            // LPRINT → same as PRINT
            case Keywords_default.OPTION:
              return this.parseOption();
            case Keywords_default.EXIT:
              return this.parseExit();
            case Keywords_default.RESTORE:
              return this.parseRestore();
            case Keywords_default.SWAP:
              return this.parseSwap();
            case Keywords_default.ON:
              return this.parseOn();
            case Keywords_default.LINE:
              return this.parseLineCommand();
            case Keywords_default.OPEN:
              return this.parseOpen();
            case Keywords_default.CLOSE:
              return this.parseClose();
            case Keywords_default.DEFINT:
              return this.parseDefType();
            case Keywords_default.WRITE:
              return this.parseWrite();
            case Keywords_default.RESUME:
              return this.parseResume();
            case Keywords_default.SCREEN:
              return this.parseSystemCommand(SystemCommandType_default.Screen);
            case Keywords_default.COLOR:
              return this.parseSystemCommand(SystemCommandType_default.Color);
            case Keywords_default.LOCATE:
              return this.parseSystemCommand(SystemCommandType_default.Locate);
            case Keywords_default.CIRCLE:
              return this.parseCircle();
            case Keywords_default.PAINT:
              return this.parsePaintCommand();
            case Keywords_default.PSET:
              return this.parsePset(SystemCommandType_default.Pset);
            case Keywords_default.PRESET:
              return this.parsePset(SystemCommandType_default.Preset);
            case Keywords_default.GET:
              if (this.peekToken()?.tokenType === TokenType_default.Hash) return this.parseFileGet();
              return this.parseGraphicsGet();
            case Keywords_default.PUT:
              if (this.peekToken()?.tokenType === TokenType_default.Hash) return this.parseFilePut();
              return this.parseGraphicsPut();
            case Keywords_default.FIELD:
              return this.parseField();
            case Keywords_default.LSET:
              return this.parseLRSet("LSET");
            case Keywords_default.RSET:
              return this.parseLRSet("RSET");
            case Keywords_default.SYSTEM:
              return new EndStatement(this.currentLine());
            case Keywords_default.CLEAR:
              this.skipToEndOfLine();
              return new CallStatement("__CLEAR__", [], this.currentLine());
            case Keywords_default.RUN:
              return new EndStatement(this.currentLine());
            // RUN restarts = end current execution
            case Keywords_default.PALETTE:
              return this.parseSystemCommand(SystemCommandType_default.Palette);
            case Keywords_default.SOUND:
              return this.parseSystemCommand(SystemCommandType_default.Sound);
            case Keywords_default.PLAY:
              return this.parseSystemCommand(SystemCommandType_default.Play);
            case Keywords_default.BEEP:
              return new SystemCommand(SystemCommandType_default.Beep, [], this.currentLine());
            case Keywords_default.SLEEP:
              return this.parseSystemCommand(SystemCommandType_default.Sleep);
            case Keywords_default.RANDOMIZE:
              return this.parseSystemCommand(SystemCommandType_default.Randomize);
            case Keywords_default.VIEW:
              return this.parseViewCommand();
            case Keywords_default.WIDTH:
              return this.parseSystemCommand(SystemCommandType_default.Width);
            case Keywords_default.WINDOW:
              return this.parseWindowCommand();
            case Keywords_default.REM: {
              const meta = this.checkRemMetacommand();
              this.skipToEndOfLine();
              return meta ?? new LabelStatement("__REM__", this.currentLine());
            }
            default:
              throw this.error(`Unexpected keyword: ${token.text}`);
          }
        }
        parseIdentifierStatement() {
          const name = this.currentToken.text;
          const line = this.currentLine();
          const upperName = name.toUpperCase();
          if (upperName === "TIMER" || upperName === "KEY") {
            const nextTok = this.peekToken();
            const nextText = nextTok?.text?.toUpperCase();
            if (nextText === "ON" || nextText === "OFF" || nextText === "STOP") {
              this.nextToken();
              return new CallStatement(`__${upperName}_${nextText}__`, [], line);
            }
          }
          const sysCmd = SYSTEM_COMMANDS.get(name.toUpperCase());
          if (sysCmd !== void 0 && this.peekToken()?.tokenType !== TokenType_default.Equals) {
            return this.parseSystemCommand(sysCmd);
          }
          const peek = this.peekToken();
          if (peek && peek.tokenType === TokenType_default.Dot) {
            this.nextToken();
            this.nextToken();
            const fullName = name + "." + this.currentToken.text;
            if (this.peekToken()?.tokenType === TokenType_default.Equals) {
              this.nextToken();
              const value = this.parseExpression();
              return new LetStatement(fullName, null, value, line);
            }
            return new CallStatement(fullName, [], line);
          }
          if (peek && peek.tokenType === TokenType_default.Equals) {
            this.nextToken();
            const value = this.parseExpression();
            return new LetStatement(name, null, value, line);
          }
          if (peek && peek.tokenType === TokenType_default.OpenParentheses) {
            this.nextToken();
            const args2 = this.parseArgList();
            this.expect(TokenType_default.CloseParentheses);
            if (this.peekToken()?.tokenType === TokenType_default.Dot) {
              this.nextToken();
              this.nextToken();
              const fullName = name + "." + this.currentToken.text;
              if (this.peekToken()?.tokenType === TokenType_default.Equals) {
                this.nextToken();
                const value = this.parseExpression();
                return new LetStatement(fullName, args2, value, line);
              }
            }
            const peekAfter = this.peekToken();
            if (peekAfter && peekAfter.tokenType === TokenType_default.Equals) {
              this.nextToken();
              const value = this.parseExpression();
              return new LetStatement(name, args2, value, line);
            }
            return new CallStatement(name, args2, line);
          }
          const args = [];
          if (peek && peek.tokenType !== TokenType_default.NewLine && peek.tokenType !== TokenType_default.Colon && peek.tokenType !== TokenType_default.Comment) {
            args.push(this.parseExpression());
            while (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
              args.push(this.parseExpression());
            }
          }
          return new CallStatement(name, args, line);
        }
        parsePrint() {
          const line = this.currentLine();
          if (this.peekToken()?.tokenType === TokenType_default.Hash) {
            this.nextToken();
            const fileNumber = this.parseExpression();
            const fileExprs = [];
            let fileFormatExpr;
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
              if (this.peekToken()?.text?.toUpperCase() === "USING") {
                this.nextToken();
                fileFormatExpr = this.parseExpression();
                if (this.peekToken()?.tokenType === TokenType_default.Semicolon) {
                  this.nextToken();
                }
              }
              while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Colon && this.peekToken().tokenType !== TokenType_default.Comment) {
                if (this.peekToken().tokenType === TokenType_default.Semicolon) {
                  this.nextToken();
                  continue;
                }
                if (this.peekToken().tokenType === TokenType_default.Comma) {
                  this.nextToken();
                  fileExprs.push(new LiteralExpression("	", line));
                  continue;
                }
                fileExprs.push(this.parseExpression());
              }
            }
            return new PrintFileStatement(fileNumber, fileExprs, line, fileFormatExpr);
          }
          if (this.peekToken()?.text?.toUpperCase() === "USING") {
            this.nextToken();
            const formatExpr = this.parseExpression();
            if (this.peekToken()?.tokenType === TokenType_default.Semicolon) {
              this.nextToken();
            }
            const usingExprs = [];
            while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Colon && this.peekToken().tokenType !== TokenType_default.Comment) {
              if (this.peekToken().tokenType === TokenType_default.Semicolon) {
                this.nextToken();
                continue;
              }
              if (this.peekToken().tokenType === TokenType_default.Comma) {
                this.nextToken();
                continue;
              }
              usingExprs.push(this.parseExpression());
            }
            return new PrintStatement(usingExprs, true, line, formatExpr);
          }
          const expressions = [];
          let newline = true;
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Colon && this.peekToken().tokenType !== TokenType_default.Comment && !this.peekIsKeyword(Keywords_default.ELSE)) {
            if (this.peekToken().tokenType === TokenType_default.Semicolon) {
              this.nextToken();
              newline = false;
              continue;
            }
            if (this.peekToken().tokenType === TokenType_default.Comma) {
              this.nextToken();
              newline = false;
              expressions.push(new LiteralExpression("	", line));
              continue;
            }
            newline = true;
            expressions.push(this.parseExpression());
          }
          return new PrintStatement(expressions, newline, line);
        }
        parseLet() {
          const line = this.currentLine();
          this.nextToken();
          const name = this.expectIdentifierName();
          let arrayIndices = null;
          if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
            this.nextToken();
            arrayIndices = this.parseArgList();
            this.expect(TokenType_default.CloseParentheses);
          }
          this.expect(TokenType_default.Equals);
          const value = this.parseExpression();
          return new LetStatement(name, arrayIndices, value, line);
        }
        parseIf() {
          const line = this.currentLine();
          const condition = this.parseExpression();
          this.expectKeyword(Keywords_default.THEN);
          const peek = this.peekToken();
          if (peek && peek.tokenType !== TokenType_default.NewLine && peek.tokenType !== TokenType_default.Comment) {
            if (peek.tokenType === TokenType_default.Integer) {
              this.nextToken();
              const target = parseInt(this.currentToken.text, 10);
              const thenStmts2 = [new GotoStatement(target, line)];
              let elseStmts2 = [];
              if (this.peekIsKeyword(Keywords_default.ELSE)) {
                this.nextToken();
                elseStmts2 = this.parseSingleLineStatements();
              }
              return new IfStatement(condition, thenStmts2, [], elseStmts2, line);
            }
            const thenStmts = this.parseSingleLineStatements();
            let elseStmts = [];
            if (this.peekIsKeyword(Keywords_default.ELSE)) {
              this.nextToken();
              elseStmts = this.parseSingleLineStatements();
            }
            return new IfStatement(condition, thenStmts, [], elseStmts, line);
          }
          this.skipNewlines();
          const thenStatements = this.parseBlockStatements(
            (kw) => kw === Keywords_default.ELSEIF || kw === Keywords_default.ELSE || kw === Keywords_default.END
          );
          const elseIfClauses = [];
          while (this.currentToken?.keyword === Keywords_default.ELSEIF) {
            const eifCondition = this.parseExpression();
            this.expectKeyword(Keywords_default.THEN);
            this.skipNewlines();
            const eifStatements = this.parseBlockStatements(
              (kw) => kw === Keywords_default.ELSEIF || kw === Keywords_default.ELSE || kw === Keywords_default.END
            );
            elseIfClauses.push({ condition: eifCondition, statements: eifStatements });
          }
          let elseStatements = [];
          if (this.currentToken?.keyword === Keywords_default.ELSE) {
            this.skipNewlines();
            elseStatements = this.parseBlockStatements(
              (kw) => kw === Keywords_default.END
            );
          }
          if (this.currentToken?.keyword === Keywords_default.END) {
            this.expectKeyword(Keywords_default.IF);
          }
          return new IfStatement(condition, thenStatements, elseIfClauses, elseStatements, line);
        }
        parseFor() {
          const line = this.currentLine();
          this.nextToken();
          const variable = this.currentToken.text;
          this.expect(TokenType_default.Equals);
          const start = this.parseExpression();
          this.expectKeyword(Keywords_default.TO);
          const end = this.parseExpression();
          let step = null;
          if (this.peekIsKeyword(Keywords_default.STEP)) {
            this.nextToken();
            step = this.parseExpression();
          }
          this.skipNewlines();
          const statements = this.parseBlockStatements(
            (kw) => kw === Keywords_default.NEXT
          );
          if (this.peekToken() && this.isIdentifier(this.peekToken())) {
            this.nextToken();
          }
          return new ForLoopStatement(variable, start, end, step, statements, line);
        }
        parseDo() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (peek?.keyword === Keywords_default.WHILE) {
            this.nextToken();
            const condition = this.parseExpression();
            this.skipNewlines();
            const statements2 = this.parseBlockStatements((kw) => kw === Keywords_default.LOOP);
            return new LoopStatement(LoopStatementType_default.DoWhile, condition, statements2, line);
          }
          if (peek?.keyword === Keywords_default.UNTIL) {
            this.nextToken();
            const condition = this.parseExpression();
            this.skipNewlines();
            const statements2 = this.parseBlockStatements((kw) => kw === Keywords_default.LOOP);
            return new LoopStatement(LoopStatementType_default.DoUntil, condition, statements2, line);
          }
          this.skipNewlines();
          const statements = this.parseBlockStatements((kw) => kw === Keywords_default.LOOP);
          const afterLoop = this.peekToken();
          if (afterLoop?.keyword === Keywords_default.WHILE) {
            this.nextToken();
            const condition = this.parseExpression();
            return new LoopStatement(LoopStatementType_default.LoopWhile, condition, statements, line);
          }
          if (afterLoop?.keyword === Keywords_default.UNTIL) {
            this.nextToken();
            const condition = this.parseExpression();
            return new LoopStatement(LoopStatementType_default.LoopUntil, condition, statements, line);
          }
          return new LoopStatement(LoopStatementType_default.DoWhile, new LiteralExpression(-1, line), statements, line);
        }
        parseWhile() {
          const line = this.currentLine();
          const condition = this.parseExpression();
          this.skipNewlines();
          const statements = this.parseBlockStatements((kw) => kw === Keywords_default.WEND);
          return new LoopStatement(LoopStatementType_default.While, condition, statements, line);
        }
        parseSelect() {
          const line = this.currentLine();
          this.expectKeyword(Keywords_default.CASE);
          const expression = this.parseExpression();
          this.skipNewlines();
          const cases = [];
          while (true) {
            this.nextToken();
            if (!this.currentToken) break;
            if (this.currentToken.tokenType === TokenType_default.NewLine) {
              this.skipNewlines();
              this.nextToken();
              if (!this.currentToken) break;
            }
            if (this.currentToken.keyword === Keywords_default.END) {
              this.expectKeyword(Keywords_default.SELECT);
              break;
            }
            if (this.currentToken.keyword !== Keywords_default.CASE) break;
            const peekNext = this.peekToken();
            if (peekNext?.keyword === Keywords_default.ELSE) {
              this.nextToken();
              this.skipNewlines();
              const stmts = this.parseCaseBody();
              cases.push({ tests: [], isElse: true, statements: stmts });
            } else {
              const tests = [];
              tests.push(this.parseCaseTest());
              while (this.peekToken()?.tokenType === TokenType_default.Comma) {
                this.nextToken();
                tests.push(this.parseCaseTest());
              }
              this.skipNewlines();
              const stmts = this.parseCaseBody();
              cases.push({ tests, isElse: false, statements: stmts });
            }
          }
          return new SelectStatement(expression, cases, line);
        }
        parseCaseTest() {
          const peek = this.peekToken();
          if (peek?.text?.toUpperCase() === "IS") {
            this.nextToken();
            this.nextToken();
            const opToken = this.currentToken;
            let operator;
            switch (opToken.tokenType) {
              case TokenType_default.Equals:
                operator = "=";
                break;
              case TokenType_default.LessThanGreaterThan:
                operator = "<>";
                break;
              case TokenType_default.LessThan:
                operator = "<";
                break;
              case TokenType_default.GreaterThan:
                operator = ">";
                break;
              case TokenType_default.LessThanEquals:
                operator = "<=";
                break;
              case TokenType_default.GreaterThanEquals:
                operator = ">=";
                break;
              default:
                throw this.error(`Expected comparison operator after IS`);
            }
            const expr2 = this.parseExpression();
            return { kind: "comparison", operator, expression: expr2 };
          }
          const expr = this.parseExpression();
          if (this.peekIsKeyword(Keywords_default.TO)) {
            this.nextToken();
            const high = this.parseExpression();
            return { kind: "range", low: expr, high };
          }
          return { kind: "value", expression: expr };
        }
        parseCaseBody() {
          const stmts = [];
          while (true) {
            const peek = this.peekToken();
            if (!peek) break;
            if (peek.tokenType === TokenType_default.NewLine) {
              this.nextToken();
              continue;
            }
            if (peek.keyword === Keywords_default.CASE || peek.keyword === Keywords_default.END) {
              break;
            }
            this.nextToken();
            if (this.currentToken.tokenType === TokenType_default.Comment || this.currentToken.tokenType === TokenType_default.Remark) {
              this.skipToEndOfLine();
              continue;
            }
            if (this.currentToken.tokenType === TokenType_default.Colon) continue;
            if (this.currentToken.tokenType === TokenType_default.Keyword) {
              if (this.peekToken()?.tokenType === TokenType_default.Equals) {
                stmts.push(this.parseIdentifierStatement());
              } else {
                this.pushStmts(stmts, this.parseKeywordStatement());
              }
            } else if (this.isIdentifier(this.currentToken)) {
              stmts.push(this.parseIdentifierStatement());
            } else if (this.currentToken.tokenType === TokenType_default.Error && this.currentToken.text === "?") {
              stmts.push(this.parsePrint());
            }
          }
          return stmts;
        }
        parseDim(isShared) {
          const line = this.currentLine();
          this.nextToken();
          if (this.currentToken?.keyword === Keywords_default.SHARED) {
            isShared = true;
            this.nextToken();
          }
          const results = [];
          do {
            const name = this.currentToken.text;
            const dimensions = [];
            const lowerBounds = [];
            let typeName = null;
            if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
              this.nextToken();
              if (this.peekToken()?.tokenType !== TokenType_default.CloseParentheses) {
                do {
                  const expr = this.parseExpression();
                  if (this.peekIsKeyword(Keywords_default.TO)) {
                    this.nextToken();
                    const upper = this.parseExpression();
                    dimensions.push(upper);
                    lowerBounds.push(expr);
                  } else {
                    dimensions.push(expr);
                    lowerBounds.push(null);
                  }
                  if (this.peekToken()?.tokenType === TokenType_default.Comma) {
                    this.nextToken();
                  } else {
                    break;
                  }
                } while (true);
              }
              this.expect(TokenType_default.CloseParentheses);
            }
            if (this.peekIsKeyword(Keywords_default.AS)) {
              this.nextToken();
              this.nextToken();
              typeName = this.currentToken.text;
            }
            results.push(new DimStatement(name, dimensions, typeName, isShared, line, lowerBounds));
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
              this.nextToken();
            } else {
              break;
            }
          } while (true);
          return results;
        }
        parseGoto() {
          const line = this.currentLine();
          this.nextToken();
          const target = this.parseTarget();
          return new GotoStatement(target, line);
        }
        parseGosub() {
          const line = this.currentLine();
          this.nextToken();
          const target = this.parseTarget();
          return new GosubStatement(target, line);
        }
        parseEnd() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (!peek || peek.tokenType === TokenType_default.NewLine || peek.tokenType === TokenType_default.Colon) {
            return new EndStatement(line);
          }
          return new EndStatement(line);
        }
        parseInput(isLineInput = false) {
          const line = this.currentLine();
          if (this.peekToken()?.tokenType === TokenType_default.Hash) {
            this.nextToken();
            const fileNumber = this.parseExpression();
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
            }
            const variables2 = [];
            this.nextToken();
            variables2.push(this.currentToken.text);
            while (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
              this.nextToken();
              variables2.push(this.currentToken.text);
            }
            return new InputFileStatement(fileNumber, variables2, isLineInput, line);
          }
          let prompt = null;
          let suppressQuestion = false;
          const peek = this.peekToken();
          if (peek?.tokenType === TokenType_default.String) {
            this.nextToken();
            prompt = this.currentToken.text.slice(1, -1);
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              suppressQuestion = true;
              this.nextToken();
            } else if (this.peekToken()?.tokenType === TokenType_default.Semicolon) {
              this.nextToken();
            }
          }
          const variables = [];
          this.nextToken();
          variables.push(this.currentToken.text);
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            this.nextToken();
            variables.push(this.currentToken.text);
          }
          return new InputStatement(prompt, variables, line, isLineInput, suppressQuestion);
        }
        parseData() {
          const line = this.currentLine();
          const values = [];
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Comment) {
            this.nextToken();
            if (this.currentToken.tokenType === TokenType_default.Comma) continue;
            if (this.currentToken.tokenType === TokenType_default.String) {
              values.push(this.currentToken.text.slice(1, -1));
            } else if (this.currentToken.tokenType === TokenType_default.Integer) {
              values.push(parseInt(this.currentToken.text, 10));
            } else if (this.currentToken.tokenType === TokenType_default.Float) {
              values.push(parseFloat(this.currentToken.text));
            } else if (this.currentToken.tokenType === TokenType_default.Dash) {
              this.nextToken();
              const negToken = this.currentToken;
              if (negToken.tokenType === TokenType_default.Integer) {
                values.push(-parseInt(negToken.text, 10));
              } else if (negToken.tokenType === TokenType_default.Float) {
                values.push(-parseFloat(negToken.text));
              }
            } else {
              values.push(this.currentToken.text);
            }
          }
          return new DataStatement(values, line);
        }
        parseRead() {
          const line = this.currentLine();
          const variables = [];
          const targets = [];
          this.nextToken();
          let name = this.currentToken.text;
          let indices;
          if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
            this.nextToken();
            indices = this.parseArgList();
            this.expect(TokenType_default.CloseParentheses);
          }
          variables.push(name);
          targets.push({ name, indices });
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            this.nextToken();
            name = this.currentToken.text;
            indices = void 0;
            if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
              this.nextToken();
              indices = this.parseArgList();
              this.expect(TokenType_default.CloseParentheses);
            }
            variables.push(name);
            targets.push({ name, indices });
          }
          return new ReadStatement(variables, line, targets);
        }
        parseCall() {
          const line = this.currentLine();
          this.nextToken();
          const name = this.currentToken.text;
          let args = [];
          if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
            this.nextToken();
            args = this.parseArgList();
            this.expect(TokenType_default.CloseParentheses);
          }
          return new CallStatement(name, args, line);
        }
        parseSub() {
          const line = this.currentLine();
          this.nextToken();
          const name = this.currentToken.text;
          const params = this.parseParamList();
          this.skipNewlines();
          const statements = this.parseBlockStatements((kw) => kw === Keywords_default.END);
          this.expectKeyword(Keywords_default.SUB);
          return new SubRoutineDeclaration(name, params, statements, line);
        }
        parseFunction() {
          const line = this.currentLine();
          this.nextToken();
          const name = this.currentToken.text;
          const params = this.parseParamList();
          this.skipNewlines();
          const statements = this.parseBlockStatements((kw) => kw === Keywords_default.END);
          this.expectKeyword(Keywords_default.FUNCTION);
          return new FunctionDeclaration(name, params, statements, line);
        }
        parseType() {
          const line = this.currentLine();
          this.nextToken();
          const name = this.currentToken.text;
          this.skipNewlines();
          const fields = [];
          while (this.nextToken()) {
            if (!this.currentToken) break;
            if (this.currentToken.tokenType === TokenType_default.NewLine) {
              this.skipNewlines();
              continue;
            }
            if (this.currentToken.keyword === Keywords_default.END) {
              this.expectKeyword(Keywords_default.TYPE);
              break;
            }
            const fieldName = this.currentToken.text;
            this.expectKeyword(Keywords_default.AS);
            this.nextToken();
            const typeName = this.currentToken.text;
            fields.push(new TypeFieldDeclaration(fieldName, typeName, this.currentLine()));
            this.skipToEndOfLine();
          }
          return new TypeDeclaration(name, fields, line);
        }
        parseDeclare() {
          this.skipToEndOfLine();
        }
        parseConst() {
          const line = this.currentLine();
          this.nextToken();
          const name = this.currentToken.text;
          this.expect(TokenType_default.Equals);
          const value = this.parseExpression();
          const stmt = new LetStatement(name, null, value, line);
          stmt.isConst = true;
          return stmt;
        }
        parseDef() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (!peek || peek.text.toUpperCase().startsWith("FN") === false) {
            this.skipToEndOfLine();
            return new LabelStatement("__DEF__", line);
          }
          this.nextToken();
          const fullName = this.currentToken.text;
          const parameters = [];
          if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
            this.nextToken();
            while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.CloseParentheses) {
              this.nextToken();
              if (this.currentToken.tokenType === TokenType_default.Comma) continue;
              parameters.push(this.currentToken.text);
            }
            this.expect(TokenType_default.CloseParentheses);
          }
          this.expect(TokenType_default.Equals);
          const body = this.parseExpression();
          return new DefFnStatement(fullName, parameters, body, line);
        }
        parseStatic() {
          const stmts = this.parseDim(false);
          for (const s of stmts) s.isStatic = true;
          return stmts;
        }
        parseErase() {
          const line = this.currentLine();
          const names = [];
          this.nextToken();
          names.push(this.currentToken.text);
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            this.nextToken();
            names.push(this.currentToken.text);
          }
          const args = names.map((n) => new VariableExpression(n, line));
          return new CallStatement("__ERASE__", args, line);
        }
        parseExit() {
          const line = this.currentLine();
          this.nextToken();
          const kind = this.currentToken?.text?.toUpperCase() ?? "";
          return new GotoStatement("__EXIT_" + kind + "__", line);
        }
        parseRestore() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (peek && peek.tokenType !== TokenType_default.NewLine && peek.tokenType !== TokenType_default.Colon && peek.tokenType !== TokenType_default.Comment) {
            this.nextToken();
            const label = this.currentToken.text;
            return new CallStatement("__RESTORE__", [new LiteralExpression(label, line)], line);
          }
          return new CallStatement("__RESTORE__", [], line);
        }
        parseSwap() {
          const line = this.currentLine();
          this.nextToken();
          const var1 = this.currentToken.text;
          this.expect(TokenType_default.Comma);
          this.nextToken();
          const var2 = this.currentToken.text;
          return new CallStatement("__SWAP__", [
            new VariableExpression(var1, line),
            new VariableExpression(var2, line)
          ], line);
        }
        parseOn() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (peek?.keyword === Keywords_default.ERROR) {
            this.nextToken();
            this.expectKeyword(Keywords_default.GOTO);
            this.nextToken();
            const target = this.currentToken.tokenType === TokenType_default.Integer ? parseInt(this.currentToken.text, 10) : this.currentToken.text;
            return new OnErrorStatement(target, line);
          }
          if (peek?.text?.toUpperCase() === "TIMER") {
            this.nextToken();
            this.expect(TokenType_default.OpenParentheses);
            const interval = this.parseExpression();
            this.expect(TokenType_default.CloseParentheses);
            this.expectKeyword(Keywords_default.GOSUB);
            this.nextToken();
            const target = this.currentToken.tokenType === TokenType_default.Integer ? parseInt(this.currentToken.text, 10) : this.currentToken.text;
            return new CallStatement("__ON_TIMER__", [
              interval,
              new LiteralExpression(target, line)
            ], line);
          }
          if (peek?.text?.toUpperCase() === "KEY") {
            this.nextToken();
            this.expect(TokenType_default.OpenParentheses);
            const keyNum = this.parseExpression();
            this.expect(TokenType_default.CloseParentheses);
            this.expectKeyword(Keywords_default.GOSUB);
            this.nextToken();
            const target = this.currentToken.tokenType === TokenType_default.Integer ? parseInt(this.currentToken.text, 10) : this.currentToken.text;
            return new CallStatement("__ON_KEY__", [
              keyNum,
              new LiteralExpression(target, line)
            ], line);
          }
          const expr = this.parseExpression();
          const isGosub = this.currentToken?.keyword === Keywords_default.GOSUB || this.peekToken()?.keyword === Keywords_default.GOSUB;
          if (this.peekToken()?.keyword === Keywords_default.GOTO || this.peekToken()?.keyword === Keywords_default.GOSUB) {
            this.nextToken();
          }
          const targets = [];
          this.nextToken();
          targets.push(this.currentToken.tokenType === TokenType_default.Integer ? parseInt(this.currentToken.text, 10) : this.currentToken.text);
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            this.nextToken();
            targets.push(this.currentToken.tokenType === TokenType_default.Integer ? parseInt(this.currentToken.text, 10) : this.currentToken.text);
          }
          return new OnGotoStatement(expr, targets, isGosub, line);
        }
        parseLineCommand() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (peek?.keyword === Keywords_default.INPUT) {
            this.nextToken();
            const stmt = this.parseInput(true);
            if (stmt instanceof InputStatement) {
              stmt.isLineInput = true;
            }
            return stmt;
          }
          const [x1, y1] = this.parseCoordinate();
          if (this.peekToken()?.tokenType !== TokenType_default.Dash) {
            throw this.error("Expected - between coordinates in LINE");
          }
          this.nextToken();
          const [x2, y2] = this.parseCoordinate();
          const args = [x1, y1, x2, y2];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              args.push(new LiteralExpression(15, line));
            } else {
              args.push(this.parseExpression());
            }
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
              this.nextToken();
              const styleText = this.currentToken.text.toUpperCase();
              if (styleText === "B") {
                if (this.peekToken()?.text?.toUpperCase() === "F") {
                  this.nextToken();
                  args.push(new LiteralExpression("BF", line));
                } else {
                  args.push(new LiteralExpression("B", line));
                }
              } else if (styleText === "BF") {
                args.push(new LiteralExpression("BF", line));
              }
            }
          }
          return new SystemCommand(SystemCommandType_default.Line, args, line);
        }
        parseCoordinate() {
          if (this.peekToken()?.tokenType !== TokenType_default.OpenParentheses) {
            throw this.error("Expected ( for coordinate");
          }
          this.nextToken();
          const x = this.parseExpression();
          if (this.peekToken()?.tokenType !== TokenType_default.Comma) {
            throw this.error("Expected , in coordinate pair");
          }
          this.nextToken();
          const y = this.parseExpression();
          if (this.peekToken()?.tokenType !== TokenType_default.CloseParentheses) {
            throw this.error("Expected ) after coordinate");
          }
          this.nextToken();
          return [x, y];
        }
        parseCircle() {
          const line = this.currentLine();
          const [x, y] = this.parseCoordinate();
          const args = [x, y];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              args.push(new LiteralExpression(15, line));
            } else {
              args.push(this.parseExpression());
            }
          }
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              args.push(new LiteralExpression(void 0, line));
            } else {
              args.push(this.parseExpression());
            }
          }
          return new SystemCommand(SystemCommandType_default.Circle, args, line);
        }
        parseWindowCommand() {
          const line = this.currentLine();
          if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
            const [x1, y1] = this.parseCoordinate();
            if (this.peekToken()?.tokenType !== TokenType_default.Dash) {
              throw this.error("Expected - between coordinates in WINDOW");
            }
            this.nextToken();
            const [x2, y2] = this.parseCoordinate();
            return new SystemCommand(SystemCommandType_default.Window, [x1, y1, x2, y2], line);
          }
          return new SystemCommand(SystemCommandType_default.Window, [], line);
        }
        parseViewCommand() {
          const line = this.currentLine();
          if (this.peekToken()?.keyword === Keywords_default.PRINT) {
            this.nextToken();
            const args = [];
            if (this.peekToken() != null && this.peekToken()?.tokenType !== TokenType_default.NewLine && this.peekToken()?.tokenType !== TokenType_default.Colon) {
              args.push(this.parseExpression());
              if (this.peekToken()?.keyword === Keywords_default.TO) {
                this.nextToken();
                args.push(this.parseExpression());
              }
            }
            return new SystemCommand(SystemCommandType_default.View, args, line);
          }
          return this.parseSystemCommand(SystemCommandType_default.View);
        }
        parsePaintCommand() {
          const line = this.currentLine();
          const [x, y] = this.parseCoordinate();
          const args = [x, y];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          return new SystemCommand(SystemCommandType_default.Paint, args, line);
        }
        parsePset(cmdType = SystemCommandType_default.Pset) {
          const line = this.currentLine();
          const [x, y] = this.parseCoordinate();
          const args = [x, y];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          return new SystemCommand(cmdType, args, line);
        }
        parseGraphicsGet() {
          const line = this.currentLine();
          const [x1, y1] = this.parseCoordinate();
          if (this.peekToken()?.tokenType !== TokenType_default.Dash) {
            throw this.error("Expected - between coordinates in GET");
          }
          this.nextToken();
          const [x2, y2] = this.parseCoordinate();
          const args = [x1, y1, x2, y2];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          return new SystemCommand(SystemCommandType_default.Get, args, line);
        }
        parseGraphicsPut() {
          const line = this.currentLine();
          const [x, y] = this.parseCoordinate();
          const args = [x, y];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            this.nextToken();
            args.push(new LiteralExpression(this.currentToken.text.toUpperCase(), line));
          }
          return new SystemCommand(SystemCommandType_default.Put, args, line);
        }
        parseOpen() {
          const line = this.currentLine();
          const fileName = this.parseExpression();
          this.expectKeyword(Keywords_default.FOR);
          this.nextToken();
          const modeText = this.currentToken.text.toUpperCase();
          let mode;
          switch (modeText) {
            case "INPUT":
              mode = "INPUT";
              break;
            case "OUTPUT":
              mode = "OUTPUT";
              break;
            case "APPEND":
              mode = "APPEND";
              break;
            case "RANDOM":
              mode = "RANDOM";
              break;
            case "BINARY":
              mode = "BINARY";
              break;
            default:
              throw this.error(`Unknown file mode: ${modeText}`);
          }
          this.expectKeyword(Keywords_default.AS);
          if (this.peekToken()?.tokenType === TokenType_default.Hash) {
            this.nextToken();
          }
          const fileNumber = this.parseExpression();
          let recordLength = null;
          if (this.peekToken()?.text?.toUpperCase() === "LEN") {
            this.nextToken();
            this.expect(TokenType_default.Equals);
            recordLength = this.parseExpression();
          }
          return new OpenFileStatement(fileName, mode, fileNumber, line, recordLength);
        }
        parseFileGet() {
          const line = this.currentLine();
          this.nextToken();
          const args = [this.parseExpression()];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          return new CallStatement("__GET_FILE__", args, line);
        }
        parseFilePut() {
          const line = this.currentLine();
          this.nextToken();
          const args = [this.parseExpression()];
          if (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          return new CallStatement("__PUT_FILE__", args, line);
        }
        parseField() {
          const line = this.currentLine();
          if (this.peekToken()?.tokenType === TokenType_default.Hash) {
            this.nextToken();
          }
          const args = [this.parseExpression()];
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            const width = this.parseExpression();
            this.expectKeyword(Keywords_default.AS);
            this.nextToken();
            const varName = this.currentToken.text;
            args.push(width);
            args.push(new LiteralExpression(varName, line));
          }
          return new CallStatement("__FIELD__", args, line);
        }
        parseLRSet(which) {
          const line = this.currentLine();
          this.nextToken();
          const varName = this.currentToken.text;
          this.expect(TokenType_default.Equals);
          const value = this.parseExpression();
          return new CallStatement("__" + which + "__", [new LiteralExpression(varName, line), value], line);
        }
        parseClose() {
          const line = this.currentLine();
          const fileNumbers = [];
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Colon) {
            if (this.peekToken().tokenType === TokenType_default.Hash) {
              this.nextToken();
            }
            fileNumbers.push(this.parseExpression());
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
            } else {
              break;
            }
          }
          return new CloseFileStatement(fileNumbers, line);
        }
        parseDefType() {
          const line = this.currentLine();
          const args = [];
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine) {
            this.nextToken();
            if (!this.currentToken) break;
            const text = this.currentToken.text.toUpperCase();
            if (/^[A-Z]$/.test(text)) {
              let startChar = text.charCodeAt(0);
              let endChar = startChar;
              const dash = this.peekToken();
              if (dash && dash.text === "-") {
                this.nextToken();
                this.nextToken();
                if (this.currentToken && /^[A-Z]$/i.test(this.currentToken.text)) {
                  endChar = this.currentToken.text.toUpperCase().charCodeAt(0);
                }
              }
              args.push(new LiteralExpression(startChar, line));
              args.push(new LiteralExpression(endChar, line));
            }
          }
          if (args.length === 0) {
            this.skipToEndOfLine();
            return new LabelStatement("__DEFTYPE__", line);
          }
          return new CallStatement("__DEFINT__", args, line);
        }
        parseOption() {
          const line = this.currentLine();
          this.nextToken();
          const expr = this.parseExpression();
          return new CallStatement("__OPTION_BASE__", [expr], line);
        }
        parseWrite() {
          const line = this.currentLine();
          const expressions = [];
          let fileNumber;
          if (this.peekToken()?.tokenType === TokenType_default.Hash) {
            this.nextToken();
            fileNumber = this.parseExpression();
            this.expect(TokenType_default.Comma);
          }
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Comment) {
            if (this.peekToken().tokenType === TokenType_default.Comma) {
              this.nextToken();
              continue;
            }
            expressions.push(this.parseExpression());
          }
          return new WriteStatement(expressions, line, fileNumber);
        }
        parseResume() {
          const line = this.currentLine();
          const peek = this.peekToken();
          if (!peek || peek.tokenType === TokenType_default.NewLine || peek.tokenType === TokenType_default.Comment) {
            return new ResumeStatement("current", null, line);
          }
          if (peek.text.toUpperCase() === "NEXT") {
            this.nextToken();
            return new ResumeStatement("next", null, line);
          }
          this.nextToken();
          const target = this.currentToken.tokenType === TokenType_default.Integer ? parseInt(this.currentToken.text, 10) : this.currentToken.text;
          return new ResumeStatement("label", target, line);
        }
        parseSystemCommand(cmdType) {
          const line = this.currentLine();
          const args = [];
          let expectArg = true;
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Colon && this.peekToken().tokenType !== TokenType_default.Comment) {
            if (this.peekToken().tokenType === TokenType_default.Comma) {
              this.nextToken();
              if (expectArg) {
                args.push(new LiteralExpression(void 0, line));
              }
              expectArg = true;
              continue;
            }
            args.push(this.parseExpression());
            expectArg = false;
          }
          return new SystemCommand(cmdType, args, line);
        }
        // ── Expression Parsing ─────────────────────────────────────
        // Precedence (lowest to highest):
        // 1. OR, XOR
        // 2. AND
        // 3. NOT (unary)
        // 4. =, <>, <, >, <=, >=
        // 5. +, - (additive)
        // 6. MOD
        // 7. \ (integer division)
        // 8. *, / (multiplicative)
        // 9. - (unary negation)
        // 10. ^ (exponent)
        parseExpression() {
          return this.parseImpExpr();
        }
        parseImpExpr() {
          let left = this.parseEqvExpr();
          while (this.peekIsKeyword(Keywords_default.IMP)) {
            this.nextToken();
            const right = this.parseEqvExpr();
            left = new BinaryExpression(left, right, BinaryOperationType_default.Imp, left.line);
          }
          return left;
        }
        parseEqvExpr() {
          let left = this.parseOrExpr();
          while (this.peekIsKeyword(Keywords_default.EQV)) {
            this.nextToken();
            const right = this.parseOrExpr();
            left = new BinaryExpression(left, right, BinaryOperationType_default.Eqv, left.line);
          }
          return left;
        }
        parseOrExpr() {
          let left = this.parseAndExpr();
          while (this.peekIsKeyword(Keywords_default.OR) || this.peekIsKeyword(Keywords_default.XOR)) {
            this.nextToken();
            const op = this.currentToken.keyword === Keywords_default.OR ? BinaryOperationType_default.Or : BinaryOperationType_default.Xor;
            const right = this.parseAndExpr();
            left = new BinaryExpression(left, right, op, left.line);
          }
          return left;
        }
        parseAndExpr() {
          let left = this.parseNotExpr();
          while (this.peekIsKeyword(Keywords_default.AND)) {
            this.nextToken();
            const right = this.parseNotExpr();
            left = new BinaryExpression(left, right, BinaryOperationType_default.And, left.line);
          }
          return left;
        }
        parseNotExpr() {
          if (this.peekIsKeyword(Keywords_default.NOT)) {
            this.nextToken();
            const line = this.currentLine();
            const operand = this.parseComparisonExpr();
            return new UnaryExpression("not", operand, line);
          }
          return this.parseComparisonExpr();
        }
        parseComparisonExpr() {
          let left = this.parseAdditiveExpr();
          while (true) {
            const peek = this.peekToken();
            if (!peek) break;
            let op = null;
            switch (peek.tokenType) {
              case TokenType_default.Equals:
                op = BinaryOperationType_default.Equal;
                break;
              case TokenType_default.LessThanGreaterThan:
                op = BinaryOperationType_default.NotEqual;
                break;
              case TokenType_default.LessThan:
                op = BinaryOperationType_default.LessThan;
                break;
              case TokenType_default.GreaterThan:
                op = BinaryOperationType_default.GreaterThan;
                break;
              case TokenType_default.LessThanEquals:
                op = BinaryOperationType_default.LessThanOrEqual;
                break;
              case TokenType_default.GreaterThanEquals:
                op = BinaryOperationType_default.GreaterThanOrEqual;
                break;
            }
            if (op === null) break;
            this.nextToken();
            const right = this.parseAdditiveExpr();
            left = new BinaryExpression(left, right, op, left.line);
          }
          return left;
        }
        parseAdditiveExpr() {
          let left = this.parseModExpr();
          while (true) {
            const peek = this.peekToken();
            if (!peek) break;
            let op = null;
            if (peek.tokenType === TokenType_default.Plus) {
              op = BinaryOperationType_default.Add;
            } else if (peek.tokenType === TokenType_default.Dash) {
              op = BinaryOperationType_default.Subtract;
            }
            if (op === null) break;
            this.nextToken();
            const right = this.parseModExpr();
            left = new BinaryExpression(left, right, op, left.line);
          }
          return left;
        }
        parseModExpr() {
          let left = this.parseIntDivExpr();
          while (this.peekIsKeyword(Keywords_default.MOD)) {
            this.nextToken();
            const right = this.parseIntDivExpr();
            left = new BinaryExpression(left, right, BinaryOperationType_default.Modulo, left.line);
          }
          return left;
        }
        parseIntDivExpr() {
          let left = this.parseMultiplicativeExpr();
          while (this.peekToken()?.tokenType === TokenType_default.Backslash) {
            this.nextToken();
            const right = this.parseMultiplicativeExpr();
            left = new BinaryExpression(left, right, BinaryOperationType_default.IntegerDivide, left.line);
          }
          return left;
        }
        parseMultiplicativeExpr() {
          let left = this.parseUnaryExpr();
          while (true) {
            const peek = this.peekToken();
            if (!peek) break;
            let op = null;
            if (peek.tokenType === TokenType_default.Star) {
              op = BinaryOperationType_default.Multiply;
            } else if (peek.tokenType === TokenType_default.ForwardSlash) {
              op = BinaryOperationType_default.Divide;
            }
            if (op === null) break;
            this.nextToken();
            const right = this.parseUnaryExpr();
            left = new BinaryExpression(left, right, op, left.line);
          }
          return left;
        }
        parseUnaryExpr() {
          const peek = this.peekToken();
          if (peek?.tokenType === TokenType_default.Dash) {
            this.nextToken();
            const line = this.currentLine();
            const operand = this.parseExponentExpr();
            return new UnaryExpression("negate", operand, line);
          }
          return this.parseExponentExpr();
        }
        parseExponentExpr() {
          let left = this.parsePrimaryExpr();
          if (this.peekToken()?.tokenType === TokenType_default.Caret) {
            this.nextToken();
            const right = this.parseUnaryExpr();
            left = new BinaryExpression(left, right, BinaryOperationType_default.Exponent, left.line);
          }
          return left;
        }
        parsePrimaryExpr() {
          this.nextToken();
          const token = this.currentToken;
          const line = this.currentLine();
          switch (token.tokenType) {
            case TokenType_default.Integer: {
              let value;
              const upper = token.text.toUpperCase();
              if (upper.startsWith("&H")) {
                value = parseInt(upper.slice(2).replace(/&$/, ""), 16) || 0;
              } else if (upper.startsWith("&O")) {
                value = parseInt(upper.slice(2), 8) || 0;
              } else {
                value = parseInt(token.text, 10);
              }
              return new LiteralExpression(value, line);
            }
            case TokenType_default.Float:
              return new LiteralExpression(parseFloat(token.text), line);
            case TokenType_default.String:
              return new LiteralExpression(token.text.slice(1, -1), line);
            case TokenType_default.OpenParentheses: {
              const expr = this.parseExpression();
              this.expect(TokenType_default.CloseParentheses);
              return expr;
            }
            case TokenType_default.Keyword: {
              if (token.keyword === Keywords_default.NOT) {
                const operand = this.parseComparisonExpr();
                return new UnaryExpression("not", operand, line);
              }
              const name = token.text;
              if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
                this.nextToken();
                const args = this.parseArgList();
                this.expect(TokenType_default.CloseParentheses);
                return new CallExpression(name, args, line);
              }
              return new VariableExpression(name, line);
            }
            case TokenType_default.Identifier:
            case TokenType_default.StringIdentifier:
            case TokenType_default.IntegerIdentifier:
            case TokenType_default.LongIdentifier:
            case TokenType_default.SingleIdentifier:
            case TokenType_default.DoubleIdentifier: {
              const name = token.text;
              if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
                this.nextToken();
                const args = this.parseArgList();
                this.expect(TokenType_default.CloseParentheses);
                if (this.peekToken()?.tokenType === TokenType_default.Dot) {
                  this.nextToken();
                  this.nextToken();
                  const field = this.currentToken.text;
                  return new CallExpression(name, args, line, field);
                }
                return new CallExpression(name, args, line);
              }
              if (this.peekToken()?.tokenType === TokenType_default.Dot) {
                this.nextToken();
                this.nextToken();
                const field = this.currentToken.text;
                return new CallExpression(name + "." + field, [], line);
              }
              return new VariableExpression(name, line);
            }
            case TokenType_default.Dash: {
              const operand = this.parsePrimaryExpr();
              return new UnaryExpression("negate", operand, line);
            }
            default:
              throw this.error(`Unexpected token in expression: ${token.text} (${token.tokenType})`);
          }
        }
        // ── Helpers ─────────────────────────────────────────────────
        parseArgList() {
          const args = [];
          if (this.peekToken()?.tokenType === TokenType_default.CloseParentheses) {
            return args;
          }
          args.push(this.parseExpression());
          while (this.peekToken()?.tokenType === TokenType_default.Comma) {
            this.nextToken();
            args.push(this.parseExpression());
          }
          return args;
        }
        parseParamList() {
          const params = [];
          if (this.peekToken()?.tokenType !== TokenType_default.OpenParentheses) {
            return params;
          }
          this.nextToken();
          if (this.peekToken()?.tokenType === TokenType_default.CloseParentheses) {
            this.nextToken();
            return params;
          }
          while (true) {
            this.nextToken();
            const name = this.currentToken.text;
            let typeName = null;
            if (this.peekToken()?.tokenType === TokenType_default.OpenParentheses) {
              this.nextToken();
              if (this.peekToken()?.tokenType !== TokenType_default.CloseParentheses) {
                this.parseArgList();
              }
              this.expect(TokenType_default.CloseParentheses);
            }
            if (this.peekIsKeyword(Keywords_default.AS)) {
              this.nextToken();
              this.nextToken();
              typeName = this.currentToken.text;
            }
            params.push(new VariableDeclaration(name, typeName, this.currentLine()));
            if (this.peekToken()?.tokenType === TokenType_default.Comma) {
              this.nextToken();
            } else {
              break;
            }
          }
          this.expect(TokenType_default.CloseParentheses);
          return params;
        }
        parseSingleLineStatements() {
          const stmts = [];
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine && this.peekToken().tokenType !== TokenType_default.Comment && !this.peekIsKeyword(Keywords_default.ELSE)) {
            if (this.peekToken().tokenType === TokenType_default.Colon) {
              this.nextToken();
              continue;
            }
            this.nextToken();
            if (this.currentToken.tokenType === TokenType_default.Keyword) {
              if (this.peekToken()?.tokenType === TokenType_default.Equals) {
                stmts.push(this.parseIdentifierStatement());
              } else {
                this.pushStmts(stmts, this.parseKeywordStatement());
              }
            } else if (this.isIdentifier(this.currentToken)) {
              stmts.push(this.parseIdentifierStatement());
            } else if (this.currentToken.tokenType === TokenType_default.Integer) {
              stmts.push(new GotoStatement(parseInt(this.currentToken.text, 10), this.currentLine()));
            }
          }
          return stmts;
        }
        parseBlockStatements(endCondition) {
          const stmts = [];
          while (this.nextToken()) {
            if (!this.currentToken) break;
            const tt = this.currentToken.tokenType;
            if (tt === TokenType_default.NewLine) {
              this.skipNewlines();
              continue;
            }
            if (tt === TokenType_default.Comment || tt === TokenType_default.Remark) {
              const meta = this.checkMetacommand(this.currentToken.text);
              if (meta) {
                stmts.push(meta);
              }
              this.skipToEndOfLine();
              continue;
            }
            if (tt === TokenType_default.Colon) continue;
            if (tt === TokenType_default.Keyword && this.currentToken.keyword === Keywords_default.REM) {
              const meta = this.checkRemMetacommand();
              if (meta) {
                stmts.push(meta);
              }
              this.skipToEndOfLine();
              continue;
            }
            if (tt === TokenType_default.Keyword) {
              const kw = this.currentToken.keyword;
              if (kw !== null && endCondition(kw)) {
                if (kw === Keywords_default.END) {
                  const peek = this.peekToken();
                  const nextKw = peek?.keyword;
                  if (nextKw === Keywords_default.IF || nextKw === Keywords_default.SUB || nextKw === Keywords_default.FUNCTION || nextKw === Keywords_default.SELECT || nextKw === Keywords_default.TYPE) {
                    return stmts;
                  }
                } else {
                  return stmts;
                }
              }
              if (this.peekToken()?.tokenType === TokenType_default.Equals) {
                stmts.push(this.parseIdentifierStatement());
                continue;
              }
              this.pushStmts(stmts, this.parseKeywordStatement());
              continue;
            }
            if (tt === TokenType_default.Integer) {
              const lineNum = parseInt(this.currentToken.text, 10);
              stmts.push(new LabelStatement(lineNum, this.currentLine()));
              if (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine) {
                continue;
              }
              continue;
            }
            if (this.isIdentifier(this.currentToken)) {
              if (this.peekToken()?.tokenType === TokenType_default.Colon) {
                const labelName = this.currentToken.text;
                const labelLine = this.currentLine();
                this.nextToken();
                stmts.push(new LabelStatement(labelName, labelLine));
                continue;
              }
              stmts.push(this.parseIdentifierStatement());
              continue;
            }
            if (tt === TokenType_default.Error && this.currentToken.text === "?") {
              stmts.push(this.parsePrint());
              continue;
            }
          }
          return stmts;
        }
        parseTarget() {
          if (this.currentToken.tokenType === TokenType_default.Integer) {
            return parseInt(this.currentToken.text, 10);
          }
          return this.currentToken.text;
        }
        // ── Token utilities ────────────────────────────────────────
        nextToken() {
          this.pos++;
          if (this.pos < this.tokens.length) {
            this.currentToken = this.tokens[this.pos];
            if (this.currentToken.tokenType === TokenType_default.Identifier) {
              this.currentToken.keyword;
            }
            return true;
          }
          this.currentToken = null;
          return false;
        }
        peekToken() {
          const nextPos = this.pos + 1;
          if (nextPos < this.tokens.length) {
            const token = this.tokens[nextPos];
            if (token.tokenType === TokenType_default.Identifier) {
              token.keyword;
            }
            return token;
          }
          return null;
        }
        skipNewlines() {
          while (this.peekToken()?.tokenType === TokenType_default.NewLine) {
            this.nextToken();
          }
        }
        /** Check if comment text contains $DYNAMIC or $STATIC metacommand. */
        checkMetacommand(text) {
          const upper = text.toUpperCase();
          if (upper.includes("$DYNAMIC")) {
            return new CallStatement("__$DYNAMIC__", [], this.currentLine());
          }
          if (upper.includes("$STATIC")) {
            return new CallStatement("__$STATIC__", [], this.currentLine());
          }
          return null;
        }
        /** Check remaining tokens after REM for $DYNAMIC/$STATIC. */
        checkRemMetacommand() {
          let text = "";
          for (let i = this.pos + 1; i < this.tokens.length; i++) {
            const tok = this.tokens[i];
            if (tok.tokenType === TokenType_default.NewLine) break;
            text += tok.text;
          }
          const upper = text.toUpperCase();
          if (upper.includes("$DYNAMIC")) {
            return new CallStatement("__$DYNAMIC__", [], this.currentLine());
          }
          if (upper.includes("$STATIC")) {
            return new CallStatement("__$STATIC__", [], this.currentLine());
          }
          return null;
        }
        skipToEndOfLine() {
          while (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine) {
            this.nextToken();
          }
        }
        expect(type) {
          this.nextToken();
          if (!this.currentToken || this.currentToken.tokenType !== type) {
            throw this.error(`Expected ${type} but got ${this.currentToken?.text ?? "EOF"}`);
          }
        }
        expectKeyword(kw) {
          this.nextToken();
          if (!this.currentToken) {
            throw this.error(`Expected ${kw} but got EOF`);
          }
          if (this.currentToken.tokenType === TokenType_default.Identifier) {
            this.currentToken.keyword;
          }
          if (this.currentToken.keyword !== kw) {
            throw this.error(`Expected ${kw} but got ${this.currentToken.text}`);
          }
        }
        expectIdentifierName() {
          if (!this.currentToken) throw this.error("Expected identifier but got EOF");
          if (this.isIdentifier(this.currentToken)) {
            return this.currentToken.text;
          }
          throw this.error(`Expected identifier but got ${this.currentToken.text}`);
        }
        peekIsKeyword(kw) {
          const peek = this.peekToken();
          if (!peek) return false;
          return peek.keyword === kw;
        }
        isIdentifier(token) {
          return token.tokenType === TokenType_default.Identifier || token.tokenType === TokenType_default.StringIdentifier || token.tokenType === TokenType_default.IntegerIdentifier || token.tokenType === TokenType_default.LongIdentifier || token.tokenType === TokenType_default.SingleIdentifier || token.tokenType === TokenType_default.DoubleIdentifier;
        }
        currentLine() {
          return this.currentToken?.sourceInfo.startLine.lineNumber ?? 0;
        }
        error(message) {
          const line = this.currentToken?.sourceInfo.startLine.lineNumber ?? 0;
          const col = this.currentToken?.sourceInfo.startLine.lineOffset ?? 0;
          const err2 = new ParseError(`Parse error at line ${line + 1}, col ${col + 1}: ${message}`);
          err2.line = line + 1;
          err2.col = col + 1;
          return err2;
        }
        /**
         * Parse with error recovery: catches errors, skips to next line, and continues.
         * Returns the module declaration along with any collected errors.
         */
        parseWithRecovery() {
          const statements = [];
          const subRoutines = [];
          const functions = [];
          const types = [];
          const errors = [];
          this.skipNewlines();
          while (this.nextToken()) {
            if (!this.currentToken) break;
            const tt = this.currentToken.tokenType;
            if (tt === TokenType_default.NewLine) {
              this.skipNewlines();
              continue;
            }
            if (tt === TokenType_default.Comment || tt === TokenType_default.Remark) {
              const meta = this.checkMetacommand(this.currentToken.text);
              if (meta) {
                statements.push(meta);
              }
              this.skipToEndOfLine();
              continue;
            }
            if (tt === TokenType_default.Keyword && this.currentToken.keyword === Keywords_default.REM) {
              const meta = this.checkRemMetacommand();
              if (meta) {
                statements.push(meta);
              }
              this.skipToEndOfLine();
              continue;
            }
            try {
              if (tt === TokenType_default.Keyword) {
                const kw = this.currentToken.keyword;
                if (this.peekToken()?.tokenType === TokenType_default.Equals) {
                  statements.push(this.parseIdentifierStatement());
                  continue;
                }
                if (kw === Keywords_default.SUB) {
                  subRoutines.push(this.parseSub());
                  continue;
                }
                if (kw === Keywords_default.FUNCTION) {
                  functions.push(this.parseFunction());
                  continue;
                }
                if (kw === Keywords_default.TYPE) {
                  types.push(this.parseType());
                  continue;
                }
                if (kw === Keywords_default.DECLARE) {
                  this.parseDeclare();
                  continue;
                }
                this.pushStmts(statements, this.parseKeywordStatement());
                continue;
              }
              if (tt === TokenType_default.Integer) {
                const lineNum = parseInt(this.currentToken.text, 10);
                const line = this.currentLine();
                statements.push(new LabelStatement(lineNum, line));
                if (this.peekToken() && this.peekToken().tokenType !== TokenType_default.NewLine) {
                  this.nextToken();
                  if (this.currentToken.tokenType === TokenType_default.Keyword) {
                    this.pushStmts(statements, this.parseKeywordStatement());
                  } else if (this.isIdentifier(this.currentToken)) {
                    statements.push(this.parseIdentifierStatement());
                  }
                }
                continue;
              }
              if (this.isIdentifier(this.currentToken)) {
                if (this.peekToken()?.tokenType === TokenType_default.Colon) {
                  const labelName = this.currentToken.text;
                  const labelLine = this.currentLine();
                  this.nextToken();
                  statements.push(new LabelStatement(labelName, labelLine));
                  continue;
                }
                statements.push(this.parseIdentifierStatement());
                continue;
              }
              if (tt === TokenType_default.Error && this.currentToken.text === "?") {
                statements.push(this.parsePrint());
                continue;
              }
            } catch (e) {
              if (e instanceof ParseError) {
                errors.push(e);
              } else if (e instanceof Error) {
                const pe = new ParseError(e.message);
                pe.line = this.currentToken?.sourceInfo.startLine.lineNumber ? this.currentToken.sourceInfo.startLine.lineNumber + 1 : 1;
                pe.col = 1;
                errors.push(pe);
              }
              this.skipToEndOfLine();
              continue;
            }
          }
          const module = new ModuleDeclaration(statements, subRoutines, functions, types, 0);
          return { module, errors };
        }
      };
      ParseError = class extends Error {
        constructor(message) {
          super(message);
          this.line = 0;
          this.col = 0;
          this.name = "ParseError";
        }
      };
    }
  });

  // src/JBasic.ts
  init_Parser();

  // src/runtime/Interpreter.ts
  init_SyntaxType();
  init_LoopStatementType();
  init_SystemCommandType();
  init_BinaryOperationType();

  // src/runtime/MathFunctions.ts
  var _MathFunctions = class _MathFunctions {
    static setSeed(s) {
      _MathFunctions.seed = s;
    }
    static nextRandom() {
      _MathFunctions.seed = _MathFunctions.seed * 214013 + 2531011 & 2147483647;
      return (_MathFunctions.seed >> 16) / 32768;
    }
    static abs(value) {
      return Math.abs(value);
    }
    static atn(value) {
      return Math.atan(value);
    }
    static cos(value) {
      return Math.cos(value);
    }
    static sin(value) {
      return Math.sin(value);
    }
    static tan(value) {
      return Math.tan(value);
    }
    static sqr(value) {
      return Math.sqrt(value);
    }
    static int(value) {
      return Math.floor(value);
    }
    static fix(value) {
      return Math.trunc(value);
    }
    static sgn(value) {
      return Math.sign(value);
    }
    static log(value) {
      return Math.log(value);
    }
    static exp(value) {
      return Math.exp(value);
    }
    static rnd(value) {
      if (value < 0) {
        _MathFunctions.setSeed(Math.abs(value));
        return _MathFunctions.nextRandom();
      }
      if (value === 0) {
        return (_MathFunctions.seed >> 16) / 32768;
      }
      return _MathFunctions.nextRandom();
    }
    static cint(value) {
      return Math.round(value);
    }
  };
  // Seeded PRNG (linear congruential generator)
  _MathFunctions.seed = Date.now();
  var MathFunctions = _MathFunctions;

  // src/runtime/StringFunctions.ts
  var StringFunctions = class {
    static len(s) {
      return s.length;
    }
    static left(s, n) {
      return s.substring(0, n);
    }
    static right(s, n) {
      return s.substring(s.length - n);
    }
    static mid(s, start, length) {
      if (length !== void 0) {
        return s.substring(start - 1, start - 1 + length);
      }
      return s.substring(start - 1);
    }
    static instr(sOrStart, findOrS, find) {
      if (typeof sOrStart === "number") {
        const result2 = findOrS.indexOf(find, sOrStart - 1);
        return result2 === -1 ? 0 : result2 + 1;
      }
      const result = sOrStart.indexOf(findOrS);
      return result === -1 ? 0 : result + 1;
    }
    static ltrim(s) {
      return s.replace(/^\s+/, "");
    }
    static rtrim(s) {
      return s.replace(/\s+$/, "");
    }
    static ucase(s) {
      return s.toUpperCase();
    }
    static lcase(s) {
      return s.toLowerCase();
    }
    static str(n) {
      return n >= 0 ? " " + n.toString() : n.toString();
    }
    static val(s) {
      const result = parseFloat(s);
      return isNaN(result) ? 0 : result;
    }
    static chr(n) {
      return String.fromCharCode(n);
    }
    static asc(s) {
      return s.charCodeAt(0);
    }
    static string$(n, charOrCode) {
      const ch = typeof charOrCode === "number" ? String.fromCharCode(charOrCode) : charOrCode;
      return ch.repeat(n);
    }
    static space(n) {
      return " ".repeat(n);
    }
  };

  // src/runtime/Interpreter.ts
  var GotoSignal = class {
    constructor(target) {
      this.target = target;
    }
  };
  var GosubSignal = class {
    constructor(target) {
      this.target = target;
    }
  };
  var ReturnSignal = class {
  };
  var EndSignal = class {
  };
  var ResumeSignal = class {
    constructor(mode, target) {
      this.mode = mode;
      this.target = target;
    }
  };
  var SIMULATED_SPEED = 16e4;
  var LOOP_OVERHEAD = 8;
  var ConsoleIO = class {
    constructor() {
      this.outputBuffer = "";
    }
    print(text) {
      this.outputBuffer += text;
      if (text.endsWith("\n")) {
        process.stdout.write(this.outputBuffer);
        this.outputBuffer = "";
      }
    }
    async input(prompt) {
      process.stdout.write(prompt);
      return new Promise((resolve) => {
        const stdin = process.stdin;
        stdin.resume();
        stdin.setEncoding("utf8");
        stdin.once("data", (data) => {
          resolve(data.trim());
        });
      });
    }
    cls(_mode) {
      process.stdout.write("\x1B[2J\x1B[H");
    }
    locate(_row, _col) {
    }
    color(_fg, _bg) {
    }
    screen(_mode) {
    }
    sound(_freq, _duration) {
    }
    play(_musicString) {
    }
    beep() {
      process.stdout.write("\x07");
    }
    async sleep(seconds) {
      return new Promise((resolve) => setTimeout(resolve, seconds * 1e3));
    }
    setPixel(_x, _y, _c) {
    }
    line(_x1, _y1, _x2, _y2, _c, _style) {
    }
    circle(_x, _y, _r, _c, _start, _end, _aspect) {
    }
    paint(_x, _y, _c, _borderColor) {
    }
    pset(_x, _y, _c) {
    }
    getSprite(_x1, _y1, _x2, _y2) {
      return [];
    }
    putSprite(_x, _y, _data, _action) {
    }
    palette(_attr, _c) {
    }
    randomize(_seed) {
    }
    inkey() {
      return "";
    }
    timer() {
      const now = /* @__PURE__ */ new Date();
      return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1e3;
    }
    point(_x, _y) {
      return 0;
    }
    viewPrint(_top, _bottom) {
    }
    width(_cols, _rows) {
    }
  };
  var _Interpreter = class _Interpreter {
    constructor(io, dbg) {
      // Variables & scope
      this.globalVars = /* @__PURE__ */ new Map();
      this.localVarsStack = [];
      this.arrays = /* @__PURE__ */ new Map();
      // $DYNAMIC / $STATIC metacommand tracking
      // Default to 'dynamic' — matches jbasic's existing ERASE/REDIM behavior
      this.arrayAllocMode = "dynamic";
      this.dynamicArrays = /* @__PURE__ */ new Set();
      // Subroutines & functions
      this.subRoutines = /* @__PURE__ */ new Map();
      this.functions = /* @__PURE__ */ new Map();
      // DATA / READ
      this.dataValues = [];
      this.dataPointer = 0;
      this.dataLabelMap = /* @__PURE__ */ new Map();
      // Labels → statement index in the flat statement list
      this.labels = /* @__PURE__ */ new Map();
      // GOSUB return stack
      this.gosubStack = [];
      // Flat module-level statements for GOTO support
      this.moduleStatements = [];
      this.pc = 0;
      // Random number generator
      this.rngSeed = Date.now();
      // Current line being executed (for error reporting)
      this.currentLine = 0;
      // Debugger support
      this.debugger = null;
      this.callStack = ["<module>"];
      this.callDepth = 0;
      // CONST enforcement
      this.constants = /* @__PURE__ */ new Set();
      // STATIC variable storage (SUB/FUNCTION name → variable map)
      this.staticVars = /* @__PURE__ */ new Map();
      // SHARED variable names declared inside SUBs (per-call, reset on each SUB entry)
      this.sharedVars = /* @__PURE__ */ new Set();
      // DIM SHARED at module level — these variables are globally accessible from all SUBs
      this.dimSharedVars = /* @__PURE__ */ new Set();
      // DEF FN user-defined functions
      this.defFns = /* @__PURE__ */ new Map();
      // User-defined TYPE definitions
      this.userTypes = /* @__PURE__ */ new Map();
      // File I/O channels and virtual filesystem
      this.fileChannels = /* @__PURE__ */ new Map();
      this.virtualFiles = /* @__PURE__ */ new Map();
      // ON ERROR GOTO support
      this.errorHandler = null;
      this.lastError = null;
      this.errorPc = -1;
      // PC where error occurred
      // Cursor position tracking (1-based, like QBasic)
      this.cursorRow = 1;
      this.cursorCol = 1;
      // OPTION BASE support (0 or 1)
      this.optionBase = 0;
      // WINDOW coordinate mapping
      this.windowCoords = null;
      // Screen character buffer for SCREEN(row,col) function
      this.screenBuffer = [];
      this.screenCols = 80;
      this.screenRows = 25;
      this.currentFgColor = 7;
      this.currentBgColor = 0;
      // Event-driven interrupt handlers
      this.timerHandler = null;
      this.timerEnabled = false;
      this.keyHandlers = /* @__PURE__ */ new Map();
      this.keyEnabled = false;
      // Periodic yield to prevent browser freeze in tight loops
      this.lastYieldTime = 0;
      // ~60fps
      // Cancellation flag — checked during yield to allow external stop
      this.cancelled = false;
      // Statement counter for simulated TIMER (drives 486-era speed calibration)
      this.statementCounter = 0;
      this.timerBaseTime = 0;
      this.executeStartTime = 0;
      // Date.now() when execution began
      // DEFINT letter ranges — variables whose first letter is in this set are coerced to integer
      this.defIntLetters = /* @__PURE__ */ new Set();
      this.cursorPendingWrap = false;
      // ── DRAW command ──────────────────────────────────────────────
      this.drawX = 160;
      this.drawY = 100;
      this.drawAngle = 0;
      // 0-3, rotates 90° clockwise each step
      this.drawScale = 4;
      // scale factor (default 4 = 1:1 in QBasic)
      this.drawColor = 15;
      this.io = io ?? new ConsoleIO();
      this.builtins = this.createBuiltins();
      if (dbg) {
        this.debugger = dbg;
        dbg.setStateProvider(() => this.getDebugState());
        dbg.setImmediateEvaluator((source) => this.evaluateImmediate(source));
        dbg.setVariableSetter((name, value) => this.setVariableFromDebugger(name, value));
      }
    }
    /** Signal the interpreter to stop execution at the next yield point. */
    cancel() {
      this.cancelled = true;
    }
    // ── Virtual filesystem access ──
    setVirtualFile(name, content) {
      this.virtualFiles.set(name, content);
    }
    getVirtualFile(name) {
      return this.virtualFiles.get(name);
    }
    getVirtualFiles() {
      return this.virtualFiles;
    }
    // ── Immediate mode evaluation ──
    /**
     * Parse and execute a single statement in the current interpreter context.
     * Used by the immediate window during debugging.
     * Returns captured PRINT output.
     */
    async evaluateImmediate(source) {
      const Parser2 = (await Promise.resolve().then(() => (init_Parser(), Parser_exports))).default;
      const parser = new Parser2(source);
      const module = parser.parse();
      let output = "";
      const origPrint = this.io.print.bind(this.io);
      const printOverride = (text) => {
        output += text;
      };
      this.io.print = printOverride;
      try {
        const savedDebugger = this.debugger;
        this.debugger = null;
        for (const stmt of module.statements) {
          await this.executeStatement(stmt);
        }
        this.debugger = savedDebugger;
      } finally {
        this.io.print = origPrint;
      }
      return output;
    }
    // ── Debug state provider ──
    getDebugState() {
      const variables = [];
      const arrays = [];
      for (const [name, value] of this.globalVars) {
        variables.push({
          name,
          value,
          type: typeof value === "string" ? "string" : "number"
        });
      }
      if (this.localVarsStack.length > 0) {
        const locals = this.localVarsStack[this.localVarsStack.length - 1];
        for (const [name, value] of locals) {
          variables.push({
            name: name + " (local)",
            value,
            type: typeof value === "string" ? "string" : "number"
          });
        }
      }
      for (const [name, arr] of this.arrays) {
        arrays.push({
          name,
          dimensions: arr.dimensions,
          lowerBounds: arr.lowerBounds,
          values: arr.data
        });
      }
      const frames = this.callStack.map((name, i) => {
        const frameVars = [];
        if (i === 0) {
          for (const [n, v] of this.globalVars) {
            frameVars.push({ name: n, value: v, type: typeof v === "string" ? "string" : "number" });
          }
        } else if (i < this.localVarsStack.length + 1) {
          const locals = this.localVarsStack[i - 1];
          if (locals) {
            for (const [n, v] of locals) {
              frameVars.push({ name: n, value: v, type: typeof v === "string" ? "string" : "number" });
            }
          }
        }
        return { name, line: this.currentLine, variables: frameVars };
      });
      return {
        line: this.currentLine,
        callStack: frames,
        variables,
        arrays,
        running: true,
        paused: false
      };
    }
    setVariableFromDebugger(name, value) {
      const upper = name.toUpperCase();
      if (this.localVarsStack.length > 0) {
        const locals = this.localVarsStack[this.localVarsStack.length - 1];
        if (locals.has(upper)) {
          locals.set(upper, value);
          return;
        }
      }
      this.globalVars.set(upper, value);
    }
    labelKey(target) {
      return typeof target === "string" ? target.toUpperCase() : target;
    }
    runtimeError(message, line) {
      const ln = line ?? this.currentLine;
      if (ln > 0) {
        return new Error(`${message} at line ${ln}`);
      }
      return new Error(message);
    }
    async execute(module) {
      this.debugger?.onStarted();
      const now = /* @__PURE__ */ new Date();
      this.timerBaseTime = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1e3;
      this.timerBaseTime = Math.round(this.timerBaseTime * 18.2) / 18.2;
      this.statementCounter = 0;
      this.executeStartTime = Date.now();
      for (const sub of module.subRoutines) {
        this.subRoutines.set(sub.name.toUpperCase(), sub);
      }
      for (const func of module.functions) {
        const funcName = func.name.toUpperCase();
        this.functions.set(funcName, func);
        const baseName = funcName.replace(/[\$%&!#]$/, "");
        if (baseName !== funcName) {
          this.functions.set(baseName, func);
        }
      }
      for (const typeDef of module.types) {
        this.userTypes.set(typeDef.name.toUpperCase(), {
          fields: typeDef.fields.map((f) => ({ name: f.name.toUpperCase(), typeName: f.typeName.toUpperCase() }))
        });
      }
      this.collectData(module.statements);
      for (const sub of module.subRoutines) {
        this.collectData(sub.statements);
      }
      this.moduleStatements = module.statements;
      for (let i = 0; i < this.moduleStatements.length; i++) {
        const stmt = this.moduleStatements[i];
        if (stmt.syntaxType === SyntaxType_default.Label) {
          const label = stmt;
          const labelKey = typeof label.label === "string" ? label.label.toUpperCase() : label.label;
          this.labels.set(labelKey, i);
        }
      }
      this.pc = 0;
      try {
        while (this.pc < this.moduleStatements.length) {
          const stmt = this.moduleStatements[this.pc];
          this.pc++;
          try {
            await this.executeStatement(stmt);
          } catch (e) {
            if (e instanceof GotoSignal) {
              const target = e.target;
              if (target === "__EXIT__") break;
              const idx = this.labels.get(this.labelKey(target));
              if (idx === void 0) {
                throw this.runtimeError(`Label not found: ${target}`);
              }
              this.pc = idx;
              continue;
            }
            if (e instanceof GosubSignal) {
              this.gosubStack.push(this.pc);
              const idx = this.labels.get(this.labelKey(e.target));
              if (idx === void 0) {
                throw this.runtimeError(`Label not found: ${e.target}`);
              }
              this.pc = idx;
              continue;
            }
            if (e instanceof ReturnSignal) {
              const returnPc = this.gosubStack.pop();
              if (returnPc === void 0) {
                throw this.runtimeError("RETURN without GOSUB");
              }
              this.pc = returnPc;
              continue;
            }
            if (e instanceof ResumeSignal) {
              if (e.mode === "current" && this.errorPc >= 0) {
                this.pc = this.errorPc;
              } else if (e.mode === "next" && this.errorPc >= 0) {
                this.pc = this.errorPc + 1;
              } else if (e.mode === "label" && e.target !== null) {
                const idx = this.labels.get(this.labelKey(e.target));
                if (idx === void 0) {
                  throw this.runtimeError(`Label not found: ${e.target}`);
                }
                this.pc = idx;
              }
              this.lastError = null;
              continue;
            }
            if (e instanceof EndSignal) {
              return;
            }
            if (this.errorHandler && e instanceof Error) {
              this.lastError = {
                code: e.errorCode ?? 5,
                line: this.currentLine,
                message: e.message
              };
              this.errorPc = this.pc - 1;
              const idx = this.labels.get(this.labelKey(this.errorHandler.target));
              if (idx === void 0) {
                throw e;
              }
              this.pc = idx;
              continue;
            }
            throw e;
          }
        }
      } catch (e) {
        if (e instanceof EndSignal) {
          this.debugger?.onEnded();
          return;
        }
        this.debugger?.onEnded();
        throw e;
      }
      this.debugger?.onEnded();
    }
    // ── Statement execution ────────────────────────────────────
    /** Returns simulated TIMER value (seconds since midnight, quantized to 18.2 Hz). */
    getSimulatedTimer() {
      const simElapsed = this.statementCounter / SIMULATED_SPEED;
      let secs = this.timerBaseTime + simElapsed;
      secs = Math.round(secs * 18.2) / 18.2;
      return secs;
    }
    async yieldIfNeeded() {
      this.statementCounter++;
      const simElapsed = this.statementCounter / SIMULATED_SPEED;
      const realElapsed = (Date.now() - this.executeStartTime) / 1e3;
      const ahead = simElapsed - realElapsed;
      if (ahead > 4e-3) {
        const sleepMs = Math.min(ahead * 1e3, 50);
        await new Promise((resolve) => setTimeout(resolve, sleepMs));
        this.lastYieldTime = Date.now();
        if (this.cancelled) throw new Error("Program interrupted");
      } else {
        const now = Date.now();
        if (now - this.lastYieldTime >= _Interpreter.YIELD_INTERVAL_MS) {
          this.lastYieldTime = now;
          if (this.cancelled) throw new Error("Program interrupted");
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
    }
    async executeStatement(stmt) {
      await this.yieldIfNeeded();
      this.currentLine = stmt.line + 1;
      if (this.timerEnabled && this.timerHandler) {
        const currentTime = this.getSimulatedTimer();
        if (currentTime - this.timerHandler.lastFired >= this.timerHandler.interval) {
          this.timerHandler.lastFired = currentTime;
          const target = this.timerHandler.target;
          const targetKey = this.labelKey(target);
          const idx = this.labels.get(targetKey);
          if (idx !== void 0) {
            this.gosubStack.push(this.pc);
            this.pc = idx;
          }
        }
      }
      if (this.debugger) {
        await this.debugger.onBeforeStatement(this.currentLine, this.callDepth);
      }
      switch (stmt.syntaxType) {
        case SyntaxType_default.PrintStatement:
          await this.executePrint(stmt);
          break;
        case SyntaxType_default.LetStatement:
          await this.executeLet(stmt);
          break;
        case SyntaxType_default.DimStatement:
          await this.executeDim(stmt);
          break;
        case SyntaxType_default.IfStatement:
          await this.executeIf(stmt);
          break;
        case SyntaxType_default.SelectCase:
          await this.executeSelect(stmt);
          break;
        case SyntaxType_default.ForLoop:
          await this.executeFor(stmt);
          break;
        case SyntaxType_default.Loop:
          await this.executeLoop(stmt);
          break;
        case SyntaxType_default.Goto:
          throw new GotoSignal(stmt.target);
        case SyntaxType_default.Gosub:
          throw new GosubSignal(stmt.target);
        case SyntaxType_default.Return:
          throw new ReturnSignal();
        case SyntaxType_default.Call:
          await this.executeCall(stmt);
          break;
        case SyntaxType_default.Input:
          await this.executeInput(stmt);
          break;
        case SyntaxType_default.Data:
          break;
        case SyntaxType_default.Read:
          await this.executeRead(stmt);
          break;
        case SyntaxType_default.ClearScreen: {
          const clsStmt = stmt;
          const clsMode = clsStmt.mode ? Number(await this.evaluateAsync(clsStmt.mode)) : 0;
          this.io.cls(clsMode);
          if (clsMode !== 1) {
            this.cursorRow = 1;
            this.cursorCol = 1;
            this.cursorPendingWrap = false;
          }
          if (clsMode !== 2) {
            this.initScreenBuffer();
          }
          break;
        }
        case SyntaxType_default.End:
          throw new EndSignal();
        case SyntaxType_default.Label:
          break;
        case SyntaxType_default.SystemCommand:
          await this.executeSystemCommand(stmt);
          break;
        case SyntaxType_default.OnGoto:
          await this.executeOnGoto(stmt);
          break;
        case SyntaxType_default.Write:
          await this.executeWrite(stmt);
          break;
        case SyntaxType_default.DefFn:
          this.registerDefFn(stmt);
          break;
        case SyntaxType_default.OnError:
          this.executeOnError(stmt);
          break;
        case SyntaxType_default.Resume:
          this.executeResume(stmt);
          break;
        case SyntaxType_default.OpenFile:
          await this.executeOpenFile(stmt);
          break;
        case SyntaxType_default.CloseFile:
          await this.executeCloseFile(stmt);
          break;
        case SyntaxType_default.PrintFile:
          await this.executePrintFile(stmt);
          break;
        case SyntaxType_default.InputFile:
          await this.executeInputFile(stmt);
          break;
        case SyntaxType_default.LineInputFile:
          await this.executeInputFile(stmt);
          break;
        default:
          break;
      }
    }
    async executeStatements(stmts) {
      for (const stmt of stmts) {
        await this.executeStatement(stmt);
      }
    }
    async executePrint(stmt) {
      if (stmt.formatString) {
        await this.executePrintUsing(stmt);
        return;
      }
      let output = "";
      for (const expr of stmt.expressions) {
        const value = await this.evaluateAsync(expr);
        if (typeof value === "number") {
          output += (value >= 0 ? " " : "") + value.toString() + " ";
        } else if (value === "	") {
          const tabWidth = 14;
          const col = this.cursorCol - 1 + output.length;
          const spaces = tabWidth - col % tabWidth;
          output += " ".repeat(spaces);
        } else {
          output += value.toString();
        }
      }
      if (stmt.newline) {
        output += "\n";
      }
      this.io.print(output);
      this.updateCursorFromPrint(output);
    }
    updateCursorFromPrint(text) {
      for (const ch of text) {
        if (ch === "\n") {
          this.cursorPendingWrap = false;
          this.cursorRow++;
          this.cursorCol = 1;
        } else {
          if (this.cursorPendingWrap) {
            this.cursorPendingWrap = false;
            this.cursorCol = 1;
            this.cursorRow++;
          }
          this.writeToScreenBuffer(this.cursorRow, this.cursorCol, ch.charCodeAt(0));
          this.cursorCol++;
          if (this.cursorCol > this.screenCols) {
            this.cursorPendingWrap = true;
          }
        }
      }
    }
    async executePrintUsing(stmt) {
      const format = String(await this.evaluateAsync(stmt.formatString));
      const values = await this.evaluateAllAsync(stmt.expressions);
      const output = this.formatUsing(format, values);
      if (stmt.newline) this.io.print(output + "\n");
      else this.io.print(output);
      this.updateCursorFromPrint(output + (stmt.newline ? "\n" : ""));
    }
    formatUsing(format, values) {
      let output = "";
      let valueIdx = 0;
      let i = 0;
      while (i < format.length) {
        const ch = format[i];
        if (ch === "_" && i + 1 < format.length) {
          output += format[i + 1];
          i += 2;
          continue;
        }
        if (ch === "#" || ch === "+" || ch === "-" && i + 1 < format.length && format[i + 1] === "#" || ch === "$" && i + 1 < format.length && format[i + 1] === "$" || ch === "*" && i + 1 < format.length && format[i + 1] === "*") {
          let fieldWidth = 0;
          let decimals = -1;
          let hasLeadingMinus = false;
          let hasLeadingPlus = false;
          let hasTrailingPlus = false;
          let hasTrailingMinus = false;
          let hasDollar = false;
          let hasAsteriskFill = false;
          let hasCommas = false;
          let commaCount = 0;
          let hasExponent = false;
          let exponentDigits = 0;
          if (ch === "+") {
            hasLeadingPlus = true;
            i++;
          } else if (ch === "-" && format[i + 1] === "#") {
            hasLeadingMinus = true;
            i++;
          }
          if (i < format.length && format[i] === "*" && i + 1 < format.length && format[i + 1] === "*") {
            hasAsteriskFill = true;
            fieldWidth += 2;
            i += 2;
            if (i < format.length && format[i] === "$") {
              hasDollar = true;
              i++;
            }
          } else if (i < format.length && format[i] === "$" && i + 1 < format.length && format[i + 1] === "$") {
            hasDollar = true;
            fieldWidth += 2;
            i += 2;
          }
          while (i < format.length && (format[i] === "#" || format[i] === ",")) {
            if (format[i] === ",") {
              hasCommas = true;
              commaCount++;
            } else {
              fieldWidth++;
            }
            i++;
          }
          if (i < format.length && format[i] === ".") {
            decimals = 0;
            i++;
            while (i < format.length && format[i] === "#") {
              decimals++;
              i++;
            }
          }
          if (i < format.length && format[i] === "^") {
            hasExponent = true;
            while (i < format.length && format[i] === "^") {
              exponentDigits++;
              i++;
            }
          }
          if (i < format.length && format[i] === "+" && !hasLeadingPlus) {
            hasTrailingPlus = true;
            i++;
          } else if (i < format.length && format[i] === "-" && !hasLeadingMinus) {
            hasTrailingMinus = true;
            i++;
          }
          const val = valueIdx < values.length ? Number(values[valueIdx++]) : 0;
          let formatted;
          if (hasExponent) {
            const totalIntWidth = fieldWidth;
            const expStr = val.toExponential(decimals >= 0 ? decimals : 0);
            const expMatch = expStr.match(/^([+-]?\d+\.?\d*)e([+-]\d+)$/i);
            if (expMatch) {
              let mantissa = expMatch[1];
              const exp = expMatch[2];
              const expFormatted = "E" + (exp.startsWith("-") ? exp : "+" + exp.replace("+", ""));
              if (decimals >= 0) {
                mantissa = Number(mantissa).toFixed(decimals);
              }
              formatted = mantissa.padStart(totalIntWidth + (decimals >= 0 ? 1 + decimals : 0)) + expFormatted;
            } else {
              formatted = expStr;
            }
          } else if (decimals >= 0) {
            formatted = val.toFixed(decimals);
          } else {
            formatted = Math.round(val).toString();
          }
          if (hasCommas && !hasExponent) {
            const parts = formatted.split(".");
            let intPart = parts[0];
            const isNeg2 = intPart.startsWith("-");
            if (isNeg2) intPart = intPart.substring(1);
            let withCommas = "";
            for (let j = intPart.length - 1, count = 0; j >= 0; j--, count++) {
              if (count > 0 && count % 3 === 0) withCommas = "," + withCommas;
              withCommas = intPart[j] + withCommas;
            }
            if (isNeg2) withCommas = "-" + withCommas;
            formatted = parts.length > 1 ? withCommas + "." + parts[1] : withCommas;
          }
          let totalWidth = (hasLeadingMinus || hasLeadingPlus ? 1 : 0) + fieldWidth + commaCount + (decimals >= 0 ? 1 + decimals : 0) + (hasExponent ? exponentDigits : 0) + (hasTrailingPlus || hasTrailingMinus ? 1 : 0);
          const isNeg = val < 0;
          let absFormatted = formatted.startsWith("-") ? formatted.substring(1) : formatted;
          if (hasLeadingPlus) {
            absFormatted = (isNeg ? "-" : "+") + absFormatted.padStart(totalWidth - 1);
          } else if (hasTrailingPlus) {
            absFormatted = absFormatted.padStart(totalWidth - 1) + (isNeg ? "-" : "+");
          } else if (hasTrailingMinus) {
            absFormatted = absFormatted.padStart(totalWidth - 1) + (isNeg ? "-" : " ");
          } else {
            absFormatted = formatted.padStart(totalWidth);
          }
          if (hasAsteriskFill) {
            let result = "";
            let leadingDone = false;
            for (const c of absFormatted) {
              if (!leadingDone && c === " ") {
                result += "*";
              } else {
                leadingDone = true;
                result += c;
              }
            }
            absFormatted = result;
          }
          if (hasDollar && !hasAsteriskFill) {
            let result = absFormatted;
            const firstNonSpace = result.search(/\S/);
            if (firstNonSpace > 0) {
              result = result.substring(0, firstNonSpace - 1) + "$" + result.substring(firstNonSpace);
            } else {
              result = "$" + result;
            }
            absFormatted = result;
          } else if (hasDollar && hasAsteriskFill) {
            const firstDigit = absFormatted.search(/[\d-]/);
            if (firstDigit > 0) {
              absFormatted = absFormatted.substring(0, firstDigit - 1) + "$" + absFormatted.substring(firstDigit);
            }
          }
          output += absFormatted;
          continue;
        }
        if (ch === "&") {
          const val = valueIdx < values.length ? String(values[valueIdx++]) : "";
          output += val;
          i++;
          continue;
        }
        if (ch === "!") {
          const val = valueIdx < values.length ? String(values[valueIdx++]) : "";
          output += val.charAt(0);
          i++;
          continue;
        }
        if (ch === "\\") {
          let width = 2;
          i++;
          while (i < format.length && format[i] === " ") {
            width++;
            i++;
          }
          if (i < format.length && format[i] === "\\") {
            i++;
          }
          const val = valueIdx < values.length ? String(values[valueIdx++]) : "";
          output += val.substring(0, width).padEnd(width);
          continue;
        }
        output += ch;
        i++;
      }
      return output;
    }
    async executeLet(stmt) {
      const value = await this.evaluateAsync(stmt.value);
      const key = stmt.variableName.toUpperCase();
      if (stmt.isConst) {
        this.constants.add(key);
        this.globalVars.set(key, value);
        return;
      }
      if (this.constants.has(key)) {
        throw this.runtimeError(`Cannot reassign constant: ${stmt.variableName}`);
      }
      if (stmt.arrayIndices) {
        if (key === "MID$") {
          const args = stmt.arrayIndices;
          if (args.length >= 2) {
            const targetVar = args[0].name;
            const start = await this.evaluateNumberAsync(args[1]) - 1;
            const replacement = String(value);
            const original = String(this.getVariable(targetVar));
            const maxLen = args.length >= 3 ? await this.evaluateNumberAsync(args[2]) : replacement.length;
            const replLen = Math.min(maxLen, replacement.length, original.length - start);
            const result = original.substring(0, start) + replacement.substring(0, replLen) + original.substring(start + replLen);
            this.setVariable(targetVar, result);
          }
          return;
        }
        const indices = await this.evaluateAllNumberAsync(stmt.arrayIndices);
        this.setArrayElement(stmt.variableName, indices, value);
      } else {
        this.setVariable(stmt.variableName, value);
      }
    }
    executeLetSync(stmt) {
      const value = this.evaluate(stmt.value);
      const key = stmt.variableName.toUpperCase();
      if (stmt.isConst) {
        this.constants.add(key);
        this.globalVars.set(key, value);
        return;
      }
      if (this.constants.has(key)) {
        throw this.runtimeError(`Cannot reassign constant: ${stmt.variableName}`);
      }
      if (stmt.arrayIndices) {
        if (key === "MID$") {
          const args = stmt.arrayIndices;
          if (args.length >= 2) {
            const targetVar = args[0].name;
            const start = this.evaluateNumber(args[1]) - 1;
            const replacement = String(value);
            const original = String(this.getVariable(targetVar));
            const maxLen = args.length >= 3 ? this.evaluateNumber(args[2]) : replacement.length;
            const replLen = Math.min(maxLen, replacement.length, original.length - start);
            const result = original.substring(0, start) + replacement.substring(0, replLen) + original.substring(start + replLen);
            this.setVariable(targetVar, result);
          }
          return;
        }
        const indices = stmt.arrayIndices.map((e) => this.evaluateNumber(e));
        this.setArrayElement(stmt.variableName, indices, value);
      } else {
        this.setVariable(stmt.variableName, value);
      }
    }
    executeDim(stmt) {
      if (stmt.isShared && this.localVarsStack.length > 0) {
        this.sharedVars.add(stmt.name.toUpperCase());
        return;
      }
      if (stmt.isShared && this.localVarsStack.length === 0) {
        this.dimSharedVars.add(stmt.name.toUpperCase());
        if (stmt.typeName && stmt.dimensions.length === 0) {
          const typeDef = this.userTypes.get(stmt.typeName.toUpperCase());
          if (typeDef) {
            for (const field of typeDef.fields) {
              this.dimSharedVars.add(stmt.name.toUpperCase() + "." + field.name);
            }
          }
        }
      }
      if (stmt.isStatic && this.callStack.length > 1) {
        const scopeKey = this.callStack[this.callStack.length - 1].split(" ")[1]?.toUpperCase();
        if (scopeKey) {
          if (!this.staticVars.has(scopeKey)) {
            this.staticVars.set(scopeKey, /* @__PURE__ */ new Map());
          }
          const statics = this.staticVars.get(scopeKey);
          const varKey = stmt.name.toUpperCase();
          if (!statics.has(varKey)) {
            const defaultValue = stmt.typeName?.toUpperCase() === "STRING" ? "" : 0;
            statics.set(varKey, defaultValue);
          }
          if (this.localVarsStack.length > 0) {
            const scope = this.localVarsStack[this.localVarsStack.length - 1];
            if (!scope.has(varKey)) {
              scope.set(varKey, statics.get(varKey));
            }
          }
        }
        return;
      }
      if (stmt.dimensions.length > 0) {
        const arrayKey = stmt.name.toUpperCase();
        if (!stmt.isRedim && this.arrays.has(arrayKey)) {
          throw this.runtimeError("Array already dimensioned");
        }
        const hasExplicitLower = stmt.lowerBounds.some((lb) => lb !== null);
        const lowerBnds = stmt.lowerBounds.map(
          (lb) => lb !== null ? this.evaluateNumber(lb) : this.optionBase
        );
        const dims = stmt.dimensions.map((e, i) => {
          const upper = this.evaluateNumber(e);
          return upper - lowerBnds[i] + 1;
        });
        const storedLowerBounds = hasExplicitLower ? lowerBnds : void 0;
        if (stmt.typeName && this.userTypes.has(stmt.typeName.toUpperCase())) {
          const typeDef = this.userTypes.get(stmt.typeName.toUpperCase());
          for (const field of typeDef.fields) {
            const compoundKey = arrayKey + "." + field.name;
            let totalSize = 1;
            for (const d of dims) totalSize *= d;
            const defaultValue = field.typeName === "STRING" ? "" : 0;
            this.arrays.set(compoundKey, {
              dimensions: dims,
              data: new Array(totalSize).fill(defaultValue),
              lowerBounds: storedLowerBounds
            });
          }
        } else {
          let totalSize = 1;
          for (const d of dims) totalSize *= d;
          const isString = stmt.typeName?.toUpperCase() === "STRING" || this.isStringVariable(stmt.name);
          const defaultValue = isString ? "" : 0;
          this.arrays.set(arrayKey, {
            dimensions: dims,
            data: new Array(totalSize).fill(defaultValue),
            lowerBounds: storedLowerBounds
          });
        }
        if (this.arrayAllocMode === "dynamic" || stmt.isRedim) {
          this.dynamicArrays.add(arrayKey);
        }
      } else if (stmt.typeName && this.userTypes.has(stmt.typeName.toUpperCase())) {
        const typeDef = this.userTypes.get(stmt.typeName.toUpperCase());
        const varName = stmt.name.toUpperCase();
        for (const field of typeDef.fields) {
          const key = varName + "." + field.name;
          const defaultValue = field.typeName === "STRING" ? "" : 0;
          this.setVariable(key, defaultValue);
        }
      } else {
        const isString = stmt.typeName?.toUpperCase() === "STRING" || this.isStringVariable(stmt.name);
        const defaultValue = isString ? "" : 0;
        this.setVariable(stmt.name, defaultValue);
      }
    }
    async executeIf(stmt) {
      const condValue = await this.evaluateAsync(stmt.condition);
      if (this.isTruthy(condValue)) {
        await this.executeStatements(stmt.thenStatements);
        return;
      }
      for (const clause of stmt.elseIfClauses) {
        if (this.isTruthy(await this.evaluateAsync(clause.condition))) {
          await this.executeStatements(clause.statements);
          return;
        }
      }
      if (stmt.elseStatements.length > 0) {
        await this.executeStatements(stmt.elseStatements);
      }
    }
    async executeSelect(stmt) {
      const value = await this.evaluateAsync(stmt.expression);
      for (const caseClause of stmt.cases) {
        if (caseClause.isElse) {
          await this.executeStatements(caseClause.statements);
          return;
        }
        if (await this.matchCaseTestsAsync(value, caseClause.tests)) {
          await this.executeStatements(caseClause.statements);
          return;
        }
      }
    }
    async executeFor(stmt) {
      const startVal = await this.evaluateNumberAsync(stmt.start);
      const endVal = await this.evaluateNumberAsync(stmt.end);
      const stepVal = stmt.step ? await this.evaluateNumberAsync(stmt.step) : 1;
      if (stepVal === 0) throw this.runtimeError("Illegal function call", stmt.line);
      this.setVariable(stmt.variable, startVal);
      while (true) {
        await this.yieldIfNeeded();
        this.statementCounter += LOOP_OVERHEAD;
        const current = this.getVariable(stmt.variable);
        if (stepVal > 0 && current > endVal) break;
        if (stepVal < 0 && current < endVal) break;
        try {
          await this.executeStatements(stmt.statements);
        } catch (e) {
          if (e instanceof GotoSignal && e.target === "__EXIT_FOR__") break;
          throw e;
        }
        const updated = this.getVariable(stmt.variable) + stepVal;
        this.setVariable(stmt.variable, updated);
      }
    }
    async executeLoop(stmt) {
      switch (stmt.loopType) {
        case LoopStatementType_default.While:
        case LoopStatementType_default.DoWhile:
          while (this.isTruthy(await this.evaluateAsync(stmt.condition))) {
            await this.yieldIfNeeded();
            this.statementCounter += LOOP_OVERHEAD;
            try {
              await this.executeStatements(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") break;
              throw e;
            }
          }
          break;
        case LoopStatementType_default.DoUntil:
          while (!this.isTruthy(await this.evaluateAsync(stmt.condition))) {
            await this.yieldIfNeeded();
            this.statementCounter += LOOP_OVERHEAD;
            try {
              await this.executeStatements(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") break;
              throw e;
            }
          }
          break;
        case LoopStatementType_default.LoopWhile:
          do {
            await this.yieldIfNeeded();
            this.statementCounter += LOOP_OVERHEAD;
            try {
              await this.executeStatements(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") break;
              throw e;
            }
          } while (this.isTruthy(await this.evaluateAsync(stmt.condition)));
          break;
        case LoopStatementType_default.LoopUntil:
          do {
            await this.yieldIfNeeded();
            this.statementCounter += LOOP_OVERHEAD;
            try {
              await this.executeStatements(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") break;
              throw e;
            }
          } while (!this.isTruthy(await this.evaluateAsync(stmt.condition)));
          break;
      }
    }
    async executeCall(stmt) {
      const name = stmt.name.toUpperCase();
      if (name === "__RESTORE__") {
        if (stmt.args.length > 0) {
          const label = String(await this.evaluateAsync(stmt.args[0])).toUpperCase();
          const pos = this.dataLabelMap.get(label);
          if (pos !== void 0) {
            this.dataPointer = pos;
          } else {
            this.dataPointer = 0;
          }
        } else {
          this.dataPointer = 0;
        }
        return;
      }
      if (name === "__ERROR__") {
        const code = Number(await this.evaluateAsync(stmt.args[0]));
        const err2 = this.runtimeError(`Error ${code}`);
        err2.errorCode = code;
        throw err2;
      }
      if (name === "__NAME__") {
        const oldName = String(await this.evaluateAsync(stmt.args[0])).toUpperCase();
        const newName = String(await this.evaluateAsync(stmt.args[1])).toUpperCase();
        const content = this.virtualFiles.get(oldName);
        if (content === void 0) {
          throw this.runtimeError(`File not found: ${oldName}`);
        }
        this.virtualFiles.delete(oldName);
        this.virtualFiles.set(newName, content);
        return;
      }
      if (name === "__DRAW__") {
        const cmdString = String(await this.evaluateAsync(stmt.args[0]));
        this.executeDraw(cmdString);
        return;
      }
      if (name === "__KILL__") {
        const fileName = String(await this.evaluateAsync(stmt.args[0])).toUpperCase();
        if (!this.virtualFiles.has(fileName)) {
          throw this.runtimeError(`File not found: ${fileName}`);
        }
        this.virtualFiles.delete(fileName);
        return;
      }
      if (name === "__$DYNAMIC__") {
        this.arrayAllocMode = "dynamic";
        return;
      }
      if (name === "__$STATIC__") {
        this.arrayAllocMode = "static";
        return;
      }
      if (name === "__OPTION_BASE__") {
        this.optionBase = Number(await this.evaluateAsync(stmt.args[0])) === 1 ? 1 : 0;
        return;
      }
      if (name === "__DEFINT__") {
        for (let i = 0; i < stmt.args.length - 1; i += 2) {
          const startCode = Number(await this.evaluateAsync(stmt.args[i]));
          const endCode = Number(await this.evaluateAsync(stmt.args[i + 1]));
          for (let c = startCode; c <= endCode; c++) {
            this.defIntLetters.add(String.fromCharCode(c));
          }
        }
        return;
      }
      if (name === "__ERASE__") {
        for (const arg of stmt.args) {
          if (arg.syntaxType === SyntaxType_default.Variable) {
            const arrName = arg.name.toUpperCase();
            if (this.dynamicArrays.has(arrName)) {
              this.arrays.delete(arrName);
              this.dynamicArrays.delete(arrName);
            } else {
              const arr = this.arrays.get(arrName);
              if (arr) {
                const isString = arrName.endsWith("$");
                arr.data.fill(isString ? "" : 0);
              }
            }
          }
        }
        return;
      }
      if (name === "__SWAP__") {
        if (stmt.args.length === 2 && stmt.args[0].syntaxType === SyntaxType_default.Variable && stmt.args[1].syntaxType === SyntaxType_default.Variable) {
          const v1 = stmt.args[0].name;
          const v2 = stmt.args[1].name;
          const tmp = this.getVariable(v1);
          this.setVariable(v1, this.getVariable(v2));
          this.setVariable(v2, tmp);
        }
        return;
      }
      if (name === "__CLEAR__") {
        this.globalVars.clear();
        this.arrays.clear();
        this.defFns.clear();
        this.dataPointer = 0;
        this.cursorRow = 1;
        this.cursorCol = 1;
        return;
      }
      if (name === "__ON_TIMER__") {
        const interval = await this.evaluateNumberAsync(stmt.args[0]);
        const target = await this.evaluateAsync(stmt.args[1]);
        this.timerHandler = {
          interval,
          target: typeof target === "number" ? target : String(target),
          lastFired: this.io.timer()
        };
        return;
      }
      if (name === "__ON_KEY__") {
        const keyNum = await this.evaluateNumberAsync(stmt.args[0]);
        const target = await this.evaluateAsync(stmt.args[1]);
        this.keyHandlers.set(keyNum, {
          target: typeof target === "number" ? target : String(target)
        });
        return;
      }
      if (name === "__TIMER_ON__") {
        this.timerEnabled = true;
        return;
      }
      if (name === "__TIMER_OFF__") {
        this.timerEnabled = false;
        return;
      }
      if (name === "__TIMER_STOP__") {
        this.timerEnabled = false;
        return;
      }
      if (name === "__KEY_ON__") {
        this.keyEnabled = true;
        return;
      }
      if (name === "__KEY_OFF__") {
        this.keyEnabled = false;
        return;
      }
      if (name === "__KEY_STOP__") {
        this.keyEnabled = false;
        return;
      }
      if (name === "__FIELD__") {
        this.executeField(stmt.args);
        return;
      }
      if (name === "__GET_FILE__") {
        this.executeGetFile(stmt.args);
        return;
      }
      if (name === "__PUT_FILE__") {
        this.executePutFile(stmt.args);
        return;
      }
      if (name === "__LSET__" || name === "__RSET__") {
        const varName = String(await this.evaluateAsync(stmt.args[0]));
        const value = String(await this.evaluateAsync(stmt.args[1]));
        const current = String(this.getVariable(varName));
        const len = current.length;
        if (name === "__LSET__") {
          this.setVariable(varName, value.substring(0, len).padEnd(len));
        } else {
          this.setVariable(varName, value.substring(0, len).padStart(len));
        }
        return;
      }
      const sub = this.subRoutines.get(name);
      if (sub) {
        const args = await this.evaluateAllAsync(stmt.args);
        await this.callSubRoutine(sub, args, stmt.args);
        return;
      }
      throw this.runtimeError(`Unknown subroutine: ${stmt.name}`);
    }
    async executeInput(stmt) {
      let displayPrompt;
      if (stmt.isLineInput) {
        displayPrompt = stmt.prompt ?? "";
      } else if (stmt.suppressQuestion) {
        displayPrompt = stmt.prompt ?? "";
      } else {
        displayPrompt = stmt.prompt ? stmt.prompt + "? " : "? ";
      }
      const response = await this.io.input(displayPrompt);
      if (stmt.isLineInput) {
        const varName = stmt.variables[0];
        if (this.isStringVariable(varName)) {
          this.setVariable(varName, response);
        } else {
          this.setVariable(varName, parseFloat(response) || 0);
        }
        return;
      }
      if (stmt.variables.length === 1) {
        const varName = stmt.variables[0];
        if (this.isStringVariable(varName)) {
          this.setVariable(varName, response);
        } else {
          this.setVariable(varName, parseFloat(response) || 0);
        }
      } else {
        const parts = response.split(",");
        for (let i = 0; i < stmt.variables.length; i++) {
          const varName = stmt.variables[i];
          const val = (parts[i] ?? "").trim();
          if (this.isStringVariable(varName)) {
            this.setVariable(varName, val);
          } else {
            this.setVariable(varName, parseFloat(val) || 0);
          }
        }
      }
    }
    executeRead(stmt) {
      for (const target of stmt.targets) {
        if (this.dataPointer >= this.dataValues.length) {
          throw this.runtimeError("READ: Out of DATA");
        }
        const rawValue = this.dataValues[this.dataPointer++];
        const value = this.isStringVariable(target.name) ? String(rawValue) : typeof rawValue === "number" ? rawValue : parseFloat(rawValue) || 0;
        if (target.indices) {
          const indices = target.indices.map((e) => Math.trunc(this.evaluateNumber(e)));
          this.setArrayElement(target.name, indices, value);
        } else {
          this.setVariable(target.name, value);
        }
      }
    }
    async executeSystemCommand(cmd) {
      const args = await this.evaluateAllAsync(cmd.args);
      switch (cmd.commandType) {
        case SystemCommandType_default.Screen:
          this.io.screen(Number(args[0]) || 0);
          break;
        case SystemCommandType_default.Color: {
          const fgArg = args[0];
          const bgArg = args.length > 1 ? args[1] : void 0;
          if (fgArg !== void 0 && fgArg !== null) this.currentFgColor = Number(fgArg);
          if (bgArg !== void 0 && bgArg !== null) this.currentBgColor = Number(bgArg);
          this.io.color(this.currentFgColor, bgArg !== void 0 && bgArg !== null ? this.currentBgColor : void 0);
          break;
        }
        case SystemCommandType_default.Locate: {
          const row = args.length >= 1 && args[0] !== void 0 && args[0] !== null ? Math.round(Number(args[0])) : this.cursorRow;
          const col = args.length >= 2 && args[1] !== void 0 && args[1] !== null ? Math.round(Number(args[1])) : this.cursorCol;
          this.io.locate(row, col);
          this.cursorRow = row;
          this.cursorCol = col;
          this.cursorPendingWrap = false;
          break;
        }
        case SystemCommandType_default.Sound:
          this.io.sound(Number(args[0]) || 440, Number(args[1]) || 1);
          break;
        case SystemCommandType_default.Play:
          this.io.play(String(args[0]));
          break;
        case SystemCommandType_default.Beep:
          this.io.beep();
          break;
        case SystemCommandType_default.Sleep:
          if (args.length === 0) {
            await this.io.sleep(0);
          } else {
            await this.io.sleep(Number(args[0]) || 1);
          }
          break;
        case SystemCommandType_default.Randomize:
          this.rngSeed = Number(args[0]) || Date.now();
          MathFunctions.setSeed(this.rngSeed);
          this.io.randomize(this.rngSeed);
          break;
        case SystemCommandType_default.Line: {
          if (args.length >= 5) {
            const style = args.length >= 6 ? String(args[5]) : void 0;
            this.io.line(
              this.mapX(Number(args[0])),
              this.mapY(Number(args[1])),
              this.mapX(Number(args[2])),
              this.mapY(Number(args[3])),
              Number(args[4]),
              style
            );
          }
          break;
        }
        case SystemCommandType_default.Circle: {
          if (args.length >= 4) {
            const rawStart = args.length >= 5 ? args[4] : void 0;
            const rawEnd = args.length >= 6 ? args[5] : void 0;
            const rawAspect = args.length >= 7 ? args[6] : void 0;
            const start = rawStart !== void 0 && rawStart !== null ? Number(rawStart) : void 0;
            const end = rawEnd !== void 0 && rawEnd !== null ? Number(rawEnd) : void 0;
            const aspect = rawAspect !== void 0 && rawAspect !== null ? Number(rawAspect) : void 0;
            const cx = this.mapX(Number(args[0]));
            const cy = this.mapY(Number(args[1]));
            const r = this.windowCoords ? Math.abs(Number(args[2]) / (this.windowCoords.x2 - this.windowCoords.x1) * (this.io.getScreenWidth?.() ?? 640)) : Number(args[2]);
            this.io.circle(cx, cy, r, Number(args[3]), start, end, aspect);
          }
          break;
        }
        case SystemCommandType_default.Paint:
          if (args.length >= 3) {
            const borderC = args.length >= 4 ? Number(args[3]) : void 0;
            this.io.paint(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]), borderC);
          }
          break;
        case SystemCommandType_default.Pset:
          if (args.length >= 3) {
            this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]));
          }
          break;
        case SystemCommandType_default.Preset:
          this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), args.length >= 3 ? Number(args[2]) : 0);
          break;
        case SystemCommandType_default.Palette:
          if (args.length >= 2) {
            this.io.palette(Number(args[0]), Number(args[1]));
          }
          break;
        case SystemCommandType_default.Poke:
          break;
        case SystemCommandType_default.Get: {
          if (cmd.args.length >= 5) {
            const x1 = Number(args[0]);
            const y1 = Number(args[1]);
            const x2 = Number(args[2]);
            const y2 = Number(args[3]);
            const arrayExpr = cmd.args[4];
            const arrayName = arrayExpr.name ?? String(args[4]);
            const spriteData = this.io.getSprite(x1, y1, x2, y2);
            const key = arrayName.toUpperCase();
            const arr = { dimensions: [spriteData.length], data: spriteData };
            this.arrays.set(key, arr);
          }
          break;
        }
        case SystemCommandType_default.Put: {
          if (cmd.args.length >= 3) {
            const px = Number(args[0]);
            const py = Number(args[1]);
            const arrayExpr = cmd.args[2];
            const arrayName = arrayExpr.name ?? String(args[2]);
            const action = cmd.args.length >= 4 ? String(args[3]) : "XOR";
            const key = arrayName.toUpperCase();
            const arr = this.arrays.get(key);
            if (arr) {
              this.io.putSprite(px, py, arr.data.map(Number), action);
            }
          }
          break;
        }
        case SystemCommandType_default.Width:
          if (args.length >= 1) {
            this.io.width(Number(args[0]), args.length >= 2 ? Number(args[1]) : void 0);
          }
          break;
        case SystemCommandType_default.View:
          if (args.length >= 2) {
            this.io.viewPrint(Number(args[0]), Number(args[1]));
          } else if (args.length === 0) {
            this.io.viewPrint();
          }
          break;
        case SystemCommandType_default.Window:
          if (args.length >= 4) {
            this.windowCoords = {
              x1: Number(args[0]),
              y1: Number(args[1]),
              x2: Number(args[2]),
              y2: Number(args[3])
            };
          } else {
            this.windowCoords = null;
          }
          break;
      }
    }
    // ── ON GOTO/GOSUB ──────────────────────────────────────────
    async executeOnGoto(stmt) {
      const value = Math.trunc(await this.evaluateNumberAsync(stmt.expression));
      if (value < 1 || value > stmt.targets.length) return;
      const target = stmt.targets[value - 1];
      if (stmt.isGosub) {
        throw new GosubSignal(target);
      } else {
        throw new GotoSignal(target);
      }
    }
    // ── WRITE statement ──────────────────────────────────────────
    async executeWrite(stmt) {
      const parts = [];
      for (const expr of stmt.expressions) {
        const value = await this.evaluateAsync(expr);
        if (typeof value === "string") {
          parts.push(`"${value}"`);
        } else {
          parts.push(String(value));
        }
      }
      const output = parts.join(",");
      if (stmt.fileNumber) {
        const fileNum = Math.trunc(Number(await this.evaluateAsync(stmt.fileNumber)));
        const channel = this.fileChannels.get(fileNum);
        if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
        if (channel.mode === "INPUT") throw this.runtimeError(`Cannot write to file opened for INPUT`);
        channel.output.push(output);
      } else {
        this.io.print(output + "\n");
      }
    }
    // ── DEF FN ───────────────────────────────────────────────────
    registerDefFn(stmt) {
      this.defFns.set(stmt.name.toUpperCase(), stmt);
    }
    callDefFn(name, args) {
      const fn = this.defFns.get(name.toUpperCase());
      if (!fn) throw this.runtimeError(`Undefined function: ${name}`);
      const scope = /* @__PURE__ */ new Map();
      for (let i = 0; i < fn.parameters.length; i++) {
        scope.set(fn.parameters[i].toUpperCase(), args[i] ?? 0);
      }
      this.localVarsStack.push(scope);
      try {
        return this.evaluate(fn.body);
      } finally {
        this.localVarsStack.pop();
      }
    }
    // ── ON ERROR GOTO ────────────────────────────────────────────
    executeOnError(stmt) {
      if (stmt.target === 0) {
        this.errorHandler = null;
      } else {
        this.errorHandler = { target: stmt.target, pc: this.pc };
      }
    }
    executeResume(stmt) {
      throw new ResumeSignal(stmt.mode, stmt.target);
    }
    // ── Expression evaluation ──────────────────────────────────
    evaluate(expr) {
      switch (expr.syntaxType) {
        case SyntaxType_default.Literal:
          return expr.value;
        case SyntaxType_default.Variable: {
          const varName = expr.name;
          const key = varName.toUpperCase();
          const builtin = this.builtins.get(key) ?? this.builtins.get(key.replace(/[\$%&!#]$/, ""));
          if (builtin) {
            return builtin();
          }
          const zeroArgFunc = this.functions.get(key) || this.functions.get(key.replace(/[\$%&!#]$/, ""));
          if (zeroArgFunc && zeroArgFunc.parameters.length === 0) {
            return this.callFunction(zeroArgFunc, [], []);
          }
          return this.getVariable(varName);
        }
        case SyntaxType_default.BinaryExpression:
          return this.evaluateBinary(expr);
        case SyntaxType_default.UnaryExpression: {
          const unary = expr;
          const operand = this.evaluate(unary.operand);
          if (unary.operator === "negate") {
            return -operand;
          }
          return ~Math.trunc(operand);
        }
        case SyntaxType_default.CallExpression:
          return this.evaluateCallExpr(expr);
        default:
          throw this.runtimeError(`Cannot evaluate expression of type: ${expr.syntaxType}`);
      }
    }
    evaluateNumber(expr) {
      const val = this.evaluate(expr);
      if (typeof val === "number") return val;
      return parseFloat(val) || 0;
    }
    evaluateBinary(expr) {
      return this.computeBinary(this.evaluate(expr.left), this.evaluate(expr.right), expr);
    }
    computeBinary(left, right, expr) {
      if (expr.operator === BinaryOperationType_default.Add && (typeof left === "string" || typeof right === "string")) {
        return String(left) + String(right);
      }
      if (typeof left === "string" && typeof right === "string") {
        switch (expr.operator) {
          case BinaryOperationType_default.Equal:
            return left === right ? -1 : 0;
          case BinaryOperationType_default.NotEqual:
            return left !== right ? -1 : 0;
          case BinaryOperationType_default.LessThan:
            return left < right ? -1 : 0;
          case BinaryOperationType_default.GreaterThan:
            return left > right ? -1 : 0;
          case BinaryOperationType_default.LessThanOrEqual:
            return left <= right ? -1 : 0;
          case BinaryOperationType_default.GreaterThanOrEqual:
            return left >= right ? -1 : 0;
          case BinaryOperationType_default.Add:
            return left + right;
          default:
            throw this.runtimeError(`Cannot perform ${expr.operator} on strings`);
        }
      }
      const l = typeof left === "number" ? left : parseFloat(left) || 0;
      const r = typeof right === "number" ? right : parseFloat(right) || 0;
      switch (expr.operator) {
        case BinaryOperationType_default.Add:
          return l + r;
        case BinaryOperationType_default.Subtract:
          return l - r;
        case BinaryOperationType_default.Multiply:
          return l * r;
        case BinaryOperationType_default.Divide:
          if (r === 0) throw this.runtimeError("Division by zero");
          return l / r;
        case BinaryOperationType_default.IntegerDivide: {
          const li = Math.round(l);
          const ri = Math.round(r);
          if (ri === 0) throw this.runtimeError("Division by zero");
          return Math.trunc(li / ri);
        }
        case BinaryOperationType_default.Modulo:
          if (r === 0) throw this.runtimeError("Division by zero");
          return l % r;
        case BinaryOperationType_default.Exponent:
          return Math.pow(l, r);
        case BinaryOperationType_default.Equal:
          return l === r ? -1 : 0;
        case BinaryOperationType_default.NotEqual:
          return l !== r ? -1 : 0;
        case BinaryOperationType_default.LessThan:
          return l < r ? -1 : 0;
        case BinaryOperationType_default.GreaterThan:
          return l > r ? -1 : 0;
        case BinaryOperationType_default.LessThanOrEqual:
          return l <= r ? -1 : 0;
        case BinaryOperationType_default.GreaterThanOrEqual:
          return l >= r ? -1 : 0;
        case BinaryOperationType_default.And:
          return Math.trunc(l) & Math.trunc(r);
        case BinaryOperationType_default.Or:
          return Math.trunc(l) | Math.trunc(r);
        case BinaryOperationType_default.Xor:
          return Math.trunc(l) ^ Math.trunc(r);
        case BinaryOperationType_default.Eqv:
          return ~(Math.trunc(l) ^ Math.trunc(r));
        case BinaryOperationType_default.Imp:
          return ~Math.trunc(l) | Math.trunc(r);
        case BinaryOperationType_default.StringConcat:
          return String(left) + String(right);
        default:
          throw this.runtimeError(`Unknown operator: ${expr.operator}`);
      }
    }
    evaluateCallExpr(expr) {
      const name = expr.name.toUpperCase();
      if (expr.field) {
        const compoundName = expr.name + "." + expr.field;
        const indices = expr.args.map((a) => this.evaluateNumber(a));
        return this.getArrayElement(compoundName, indices);
      }
      if (name === "UBOUND" || name === "LBOUND") {
        const builtin2 = this.builtins.get(name);
        const arrName = expr.args.length > 0 && expr.args[0].syntaxType === SyntaxType_default.Variable ? expr.args[0].name : String(this.evaluate(expr.args[0]));
        const restArgs = expr.args.slice(1).map((a) => this.evaluate(a));
        return builtin2(arrName, ...restArgs);
      }
      if (name === "SCREEN") {
        if (expr.args.length >= 2) {
          const row = this.evaluateNumber(expr.args[0]) - 1;
          const col = this.evaluateNumber(expr.args[1]) - 1;
          const flag = expr.args.length >= 3 ? this.evaluateNumber(expr.args[2]) : 0;
          if (!this.screenBuffer.length) this.initScreenBuffer();
          if (row >= 0 && row < this.screenRows && col >= 0 && col < this.screenCols) {
            return flag ? this.screenBuffer[row][col].attr : this.screenBuffer[row][col].char;
          }
        }
        return 32;
      }
      const arr = this.arrays.get(name);
      if (arr) {
        const indices = expr.args.map((a) => this.evaluateNumber(a));
        return this.getArrayElement(expr.name, indices);
      }
      const builtin = this.builtins.get(name);
      if (builtin) {
        const args = expr.args.map((a) => this.evaluate(a));
        return builtin(...args);
      }
      const nameNoSuffix = name.replace(/[\$%&!#]$/, "");
      const builtinAlt = this.builtins.get(nameNoSuffix);
      if (builtinAlt) {
        const args = expr.args.map((a) => this.evaluate(a));
        return builtinAlt(...args);
      }
      const func = this.functions.get(name) || this.functions.get(name.replace(/[\$%&!#]$/, ""));
      if (func) {
        const args = expr.args.map((a) => this.evaluate(a));
        return this.callFunction(func, args, expr.args);
      }
      if (this.defFns.has(name)) {
        const args = expr.args.map((a) => this.evaluate(a));
        return this.callDefFn(name, args);
      }
      if (expr.args.length === 0 && name.includes(".")) {
        return this.getVariable(name);
      }
      if (expr.args.length > 0) {
        const indices = expr.args.map((a) => this.evaluateNumber(a));
        return this.getArrayElement(expr.name, indices);
      }
      if (expr.args.length === 0) {
        const prefix = name + ".";
        for (const key of this.arrays.keys()) {
          if (key.startsWith(prefix)) return 0;
        }
        return this.getVariable(name);
      }
      throw this.runtimeError(`Unknown function or array: ${expr.name}`);
    }
    // ── Async evaluation (used by async execution path for yielding) ──
    // Sequential evaluation helpers — avoid Promise.all which causes concurrent
    // function calls to corrupt the shared localVarsStack
    async evaluateAllAsync(exprs) {
      const results = [];
      for (const e of exprs) results.push(await this.evaluateAsync(e));
      return results;
    }
    async evaluateAllNumberAsync(exprs) {
      const results = [];
      for (const e of exprs) results.push(await this.evaluateNumberAsync(e));
      return results;
    }
    async evaluateAsync(expr) {
      switch (expr.syntaxType) {
        case SyntaxType_default.Literal:
          return expr.value;
        case SyntaxType_default.Variable: {
          const varName = expr.name;
          const key = varName.toUpperCase();
          const builtin = this.builtins.get(key) ?? this.builtins.get(key.replace(/[\$%&!#]$/, ""));
          if (builtin) return builtin();
          const zeroArgFunc = this.functions.get(key) || this.functions.get(key.replace(/[\$%&!#]$/, ""));
          if (zeroArgFunc && zeroArgFunc.parameters.length === 0) {
            return this.callFunctionAsync(zeroArgFunc, [], []);
          }
          return this.getVariable(varName);
        }
        case SyntaxType_default.BinaryExpression: {
          const bexpr = expr;
          const left = await this.evaluateAsync(bexpr.left);
          const right = await this.evaluateAsync(bexpr.right);
          return this.computeBinary(left, right, bexpr);
        }
        case SyntaxType_default.UnaryExpression: {
          const unary = expr;
          const operand = await this.evaluateAsync(unary.operand);
          if (unary.operator === "negate") return -operand;
          return ~Math.trunc(operand);
        }
        case SyntaxType_default.CallExpression:
          return this.evaluateCallExprAsync(expr);
        default:
          throw this.runtimeError(`Cannot evaluate expression of type: ${expr.syntaxType}`);
      }
    }
    async evaluateNumberAsync(expr) {
      const val = await this.evaluateAsync(expr);
      if (typeof val === "number") return val;
      return parseFloat(val) || 0;
    }
    async evaluateCallExprAsync(expr) {
      const name = expr.name.toUpperCase();
      if (expr.field) {
        const compoundName = expr.name + "." + expr.field;
        const indices = await this.evaluateAllNumberAsync(expr.args);
        return this.getArrayElement(compoundName, indices);
      }
      if (name === "UBOUND" || name === "LBOUND") {
        const builtin2 = this.builtins.get(name);
        const arrName = expr.args.length > 0 && expr.args[0].syntaxType === SyntaxType_default.Variable ? expr.args[0].name : String(await this.evaluateAsync(expr.args[0]));
        const restArgs = await this.evaluateAllAsync(expr.args.slice(1));
        return builtin2(arrName, ...restArgs);
      }
      if (name === "SCREEN") {
        if (expr.args.length >= 2) {
          const row = await this.evaluateNumberAsync(expr.args[0]) - 1;
          const col = await this.evaluateNumberAsync(expr.args[1]) - 1;
          const flag = expr.args.length >= 3 ? await this.evaluateNumberAsync(expr.args[2]) : 0;
          if (!this.screenBuffer.length) this.initScreenBuffer();
          if (row >= 0 && row < this.screenRows && col >= 0 && col < this.screenCols) {
            return flag ? this.screenBuffer[row][col].attr : this.screenBuffer[row][col].char;
          }
        }
        return 32;
      }
      const arr = this.arrays.get(name);
      if (arr) {
        const indices = await this.evaluateAllNumberAsync(expr.args);
        return this.getArrayElement(expr.name, indices);
      }
      const builtin = this.builtins.get(name);
      if (builtin) {
        const args = await this.evaluateAllAsync(expr.args);
        return builtin(...args);
      }
      const nameNoSuffix = name.replace(/[\$%&!#]$/, "");
      const builtinAlt = this.builtins.get(nameNoSuffix);
      if (builtinAlt) {
        const args = await this.evaluateAllAsync(expr.args);
        return builtinAlt(...args);
      }
      const func = this.functions.get(name) || this.functions.get(name.replace(/[\$%&!#]$/, ""));
      if (func) {
        const args = await this.evaluateAllAsync(expr.args);
        return this.callFunctionAsync(func, args, expr.args);
      }
      if (this.defFns.has(name)) {
        const args = await this.evaluateAllAsync(expr.args);
        return this.callDefFnAsync(name, args);
      }
      if (expr.args.length === 0 && name.includes(".")) {
        return this.getVariable(name);
      }
      if (expr.args.length > 0) {
        const indices = await this.evaluateAllNumberAsync(expr.args);
        return this.getArrayElement(expr.name, indices);
      }
      if (expr.args.length === 0) {
        const prefix = name + ".";
        for (const key of this.arrays.keys()) {
          if (key.startsWith(prefix)) return 0;
        }
        return this.getVariable(name);
      }
      throw this.runtimeError(`Unknown function or array: ${expr.name}`);
    }
    async callFunctionAsync(func, args, argExprs) {
      const funcKey = func.name.toUpperCase();
      const scope = /* @__PURE__ */ new Map();
      const statics = this.staticVars.get(funcKey);
      if (statics) {
        for (const [k, v] of statics) scope.set(k, v);
      }
      if (!scope.has(funcKey)) scope.set(funcKey, 0);
      for (let i = 0; i < func.parameters.length; i++) {
        scope.set(func.parameters[i].name.toUpperCase(), args[i] ?? 0);
      }
      this.localVarsStack.push(scope);
      this.callStack.push(`FUNCTION ${func.name}`);
      this.callDepth++;
      const prevShared = new Set(this.sharedVars);
      this.sharedVars.clear();
      try {
        await this.executeStatements(func.statements);
      } catch (e) {
        if (e instanceof GotoSignal && e.target === "__EXIT_FUNCTION__") {
        } else {
          throw e;
        }
      }
      const currentStatics = this.staticVars.get(funcKey);
      if (currentStatics) {
        for (const [k, v] of scope) {
          if (currentStatics.has(k)) currentStatics.set(k, v);
        }
      }
      const returnValue = scope.get(funcKey) ?? 0;
      this.localVarsStack.pop();
      this.callStack.pop();
      this.callDepth--;
      this.sharedVars = prevShared;
      if (argExprs) {
        this.writeBackByRef(func, scope, argExprs);
      }
      return returnValue;
    }
    async callDefFnAsync(name, args) {
      const fn = this.defFns.get(name.toUpperCase());
      if (!fn) throw this.runtimeError(`Undefined function: ${name}`);
      const scope = /* @__PURE__ */ new Map();
      for (let i = 0; i < fn.parameters.length; i++) {
        scope.set(fn.parameters[i].toUpperCase(), args[i] ?? 0);
      }
      this.localVarsStack.push(scope);
      try {
        return await this.evaluateAsync(fn.body);
      } finally {
        this.localVarsStack.pop();
      }
    }
    async matchCaseTestsAsync(value, tests) {
      for (const test of tests) {
        switch (test.kind) {
          case "value":
            if (value === await this.evaluateAsync(test.expression)) return true;
            break;
          case "range": {
            const low = await this.evaluateAsync(test.low);
            const high = await this.evaluateAsync(test.high);
            if (typeof value === "number" && typeof low === "number" && typeof high === "number") {
              if (value >= low && value <= high) return true;
            } else {
              if (String(value) >= String(low) && String(value) <= String(high)) return true;
            }
            break;
          }
          case "comparison": {
            const caseVal = await this.evaluateAsync(test.expression);
            const v = typeof value === "number" ? value : String(value);
            const c = typeof caseVal === "number" ? caseVal : String(caseVal);
            switch (test.operator) {
              case "=":
                if (v === c) return true;
                break;
              case "<>":
                if (v !== c) return true;
                break;
              case "<":
                if (v < c) return true;
                break;
              case ">":
                if (v > c) return true;
                break;
              case "<=":
                if (v <= c) return true;
                break;
              case ">=":
                if (v >= c) return true;
                break;
            }
            break;
          }
        }
      }
      return false;
    }
    // ── Subroutine / Function calls ────────────────────────────
    /**
     * Set up array aliases for array parameters passed by reference.
     * When `CALL MySub(BCoor())` maps to `SUB MySub(arr() AS XYPoint)`,
     * we alias compound arrays: arr.XCOOR → BCOOR.XCOOR, etc.
     * Also aliases plain (non-TYPE) arrays: arr → BCOOR.
     * Returns a list of alias keys to remove after the call.
     */
    setupArrayAliases(sub, argExprs) {
      const aliases = [];
      if (!argExprs) return aliases;
      for (let i = 0; i < sub.parameters.length && i < argExprs.length; i++) {
        const argExpr = argExprs[i];
        if (argExpr.syntaxType === SyntaxType_default.CallExpression) {
          const ce = argExpr;
          if (ce.args.length === 0) {
            const callerName = ce.name.toUpperCase();
            const paramName = sub.parameters[i].name.toUpperCase();
            if (callerName === paramName) continue;
            const callerArr = this.arrays.get(callerName);
            if (callerArr) {
              this.arrays.set(paramName, callerArr);
              aliases.push(paramName);
            }
            const callerPrefix = callerName + ".";
            const paramPrefix = paramName + ".";
            for (const [key, arr] of this.arrays.entries()) {
              if (key.startsWith(callerPrefix)) {
                const field = key.substring(callerPrefix.length);
                const aliasKey = paramPrefix + field;
                this.arrays.set(aliasKey, arr);
                aliases.push(aliasKey);
              }
            }
          }
        }
      }
      return aliases;
    }
    removeArrayAliases(aliases) {
      for (const key of aliases) {
        this.arrays.delete(key);
      }
    }
    writeBackByRef(sub, scope, argExprs) {
      for (let i = 0; i < sub.parameters.length && i < argExprs.length; i++) {
        const argExpr = argExprs[i];
        if (argExpr.syntaxType === SyntaxType_default.Variable) {
          const callerVar = argExpr.name;
          const paramKey = sub.parameters[i].name.toUpperCase();
          const finalValue = scope.get(paramKey);
          if (finalValue !== void 0) {
            this.setVariable(callerVar, finalValue);
          }
        }
      }
    }
    async callSubRoutine(sub, args, argExprs) {
      const subKey = sub.name.toUpperCase();
      const arrayAliases = this.setupArrayAliases(sub, argExprs);
      const scope = /* @__PURE__ */ new Map();
      const statics = this.staticVars.get(subKey);
      if (statics) {
        for (const [k, v] of statics) scope.set(k, v);
      }
      for (let i = 0; i < sub.parameters.length; i++) {
        scope.set(sub.parameters[i].name.toUpperCase(), args[i] ?? 0);
      }
      this.localVarsStack.push(scope);
      this.callStack.push(`SUB ${sub.name}`);
      this.callDepth++;
      const prevShared = new Set(this.sharedVars);
      this.sharedVars.clear();
      try {
        await this.executeStatements(sub.statements);
      } catch (e) {
        if (e instanceof GotoSignal && e.target === "__EXIT_SUB__") {
        } else {
          throw e;
        }
      } finally {
        const currentStatics = this.staticVars.get(subKey);
        if (currentStatics) {
          for (const [k, v] of scope) {
            if (currentStatics.has(k)) currentStatics.set(k, v);
          }
        }
        this.localVarsStack.pop();
        this.callStack.pop();
        this.callDepth--;
        this.sharedVars = prevShared;
        if (argExprs) {
          this.writeBackByRef(sub, scope, argExprs);
        }
        this.removeArrayAliases(arrayAliases);
      }
    }
    callFunction(func, args, argExprs) {
      const funcKey = func.name.toUpperCase();
      const scope = /* @__PURE__ */ new Map();
      const statics = this.staticVars.get(funcKey);
      if (statics) {
        for (const [k, v] of statics) scope.set(k, v);
      }
      if (!scope.has(funcKey)) scope.set(funcKey, 0);
      for (let i = 0; i < func.parameters.length; i++) {
        scope.set(func.parameters[i].name.toUpperCase(), args[i] ?? 0);
      }
      this.localVarsStack.push(scope);
      this.callStack.push(`FUNCTION ${func.name}`);
      this.callDepth++;
      const prevShared = new Set(this.sharedVars);
      this.sharedVars.clear();
      try {
        for (const stmt of func.statements) {
          this.executeStatementSync(stmt);
        }
      } catch (e) {
        if (e instanceof GotoSignal && e.target === "__EXIT_FUNCTION__") {
        } else {
          throw e;
        }
      }
      const currentStatics = this.staticVars.get(funcKey);
      if (currentStatics) {
        for (const [k, v] of scope) {
          if (currentStatics.has(k)) currentStatics.set(k, v);
        }
      }
      const returnValue = scope.get(funcKey) ?? 0;
      this.localVarsStack.pop();
      this.callStack.pop();
      this.callDepth--;
      this.sharedVars = prevShared;
      if (argExprs) {
        this.writeBackByRef(func, scope, argExprs);
      }
      return returnValue;
    }
    executeStatementSync(stmt) {
      switch (stmt.syntaxType) {
        case SyntaxType_default.PrintStatement:
          this.executePrintSync(stmt);
          break;
        case SyntaxType_default.LetStatement:
          this.executeLetSync(stmt);
          break;
        case SyntaxType_default.DimStatement:
          this.executeDim(stmt);
          break;
        case SyntaxType_default.IfStatement:
          this.executeIfSync(stmt);
          break;
        case SyntaxType_default.ForLoop:
          this.executeForSync(stmt);
          break;
        case SyntaxType_default.Loop:
          this.executeLoopSync(stmt);
          break;
        case SyntaxType_default.Goto:
          throw new GotoSignal(stmt.target);
        case SyntaxType_default.Return:
          throw new ReturnSignal();
        case SyntaxType_default.Call: {
          const callStmt = stmt;
          const subName = callStmt.name.toUpperCase();
          if (subName === "__RESTORE__") {
            if (callStmt.args.length > 0) {
              const label = String(this.evaluate(callStmt.args[0])).toUpperCase();
              const pos = this.dataLabelMap.get(label);
              this.dataPointer = pos !== void 0 ? pos : 0;
            } else {
              this.dataPointer = 0;
            }
            return;
          }
          if (subName === "__ERROR__") {
            const code = Number(this.evaluate(callStmt.args[0]));
            const err2 = this.runtimeError(`Error ${code}`);
            err2.errorCode = code;
            throw err2;
          }
          if (subName === "__NAME__") {
            const oldName = String(this.evaluate(callStmt.args[0])).toUpperCase();
            const newName = String(this.evaluate(callStmt.args[1])).toUpperCase();
            const content = this.virtualFiles.get(oldName);
            if (content === void 0) {
              throw this.runtimeError(`File not found: ${oldName}`);
            }
            this.virtualFiles.delete(oldName);
            this.virtualFiles.set(newName, content);
            return;
          }
          if (subName === "__DRAW__") {
            const cmdString = String(this.evaluate(callStmt.args[0]));
            this.executeDraw(cmdString);
            return;
          }
          if (subName === "__KILL__") {
            const fileName = String(this.evaluate(callStmt.args[0])).toUpperCase();
            if (!this.virtualFiles.has(fileName)) {
              throw this.runtimeError(`File not found: ${fileName}`);
            }
            this.virtualFiles.delete(fileName);
            return;
          }
          if (subName === "__$DYNAMIC__") {
            this.arrayAllocMode = "dynamic";
            return;
          }
          if (subName === "__$STATIC__") {
            this.arrayAllocMode = "static";
            return;
          }
          if (subName === "__OPTION_BASE__") {
            this.optionBase = Number(this.evaluate(callStmt.args[0])) === 1 ? 1 : 0;
            return;
          }
          if (subName === "__DEFINT__") {
            for (let i = 0; i < callStmt.args.length - 1; i += 2) {
              const startCode = Number(this.evaluate(callStmt.args[i]));
              const endCode = Number(this.evaluate(callStmt.args[i + 1]));
              for (let c = startCode; c <= endCode; c++) {
                this.defIntLetters.add(String.fromCharCode(c));
              }
            }
            return;
          }
          if (subName === "__ERASE__") {
            for (const arg of callStmt.args) {
              if (arg.syntaxType === SyntaxType_default.Variable) {
                const arrName = arg.name.toUpperCase();
                if (this.dynamicArrays.has(arrName)) {
                  this.arrays.delete(arrName);
                  this.dynamicArrays.delete(arrName);
                } else {
                  const arr = this.arrays.get(arrName);
                  if (arr) {
                    const isString = arrName.endsWith("$");
                    arr.data.fill(isString ? "" : 0);
                  }
                }
              }
            }
            return;
          }
          if (subName === "__SWAP__") {
            if (callStmt.args.length === 2) {
              const v1 = callStmt.args[0].name;
              const v2 = callStmt.args[1].name;
              const tmp = this.getVariable(v1);
              this.setVariable(v1, this.getVariable(v2));
              this.setVariable(v2, tmp);
            }
            return;
          }
          if (subName === "__CLEAR__") {
            this.globalVars.clear();
            this.arrays.clear();
            this.defFns.clear();
            this.dataPointer = 0;
            this.cursorRow = 1;
            this.cursorCol = 1;
            return;
          }
          if (subName === "__ON_TIMER__") {
            const interval = this.evaluateNumber(callStmt.args[0]);
            const target = this.evaluate(callStmt.args[1]);
            this.timerHandler = { interval, target: typeof target === "number" ? target : String(target), lastFired: this.io.timer() };
            return;
          }
          if (subName === "__ON_KEY__") {
            const keyNum = this.evaluateNumber(callStmt.args[0]);
            const target = this.evaluate(callStmt.args[1]);
            this.keyHandlers.set(keyNum, { target: typeof target === "number" ? target : String(target) });
            return;
          }
          if (subName === "__TIMER_ON__") {
            this.timerEnabled = true;
            return;
          }
          if (subName === "__TIMER_OFF__") {
            this.timerEnabled = false;
            return;
          }
          if (subName === "__TIMER_STOP__") {
            this.timerEnabled = false;
            return;
          }
          if (subName === "__KEY_ON__") {
            this.keyEnabled = true;
            return;
          }
          if (subName === "__KEY_OFF__") {
            this.keyEnabled = false;
            return;
          }
          if (subName === "__KEY_STOP__") {
            this.keyEnabled = false;
            return;
          }
          if (subName === "__FIELD__") {
            this.executeField(callStmt.args);
            return;
          }
          if (subName === "__GET_FILE__") {
            this.executeGetFile(callStmt.args);
            return;
          }
          if (subName === "__PUT_FILE__") {
            this.executePutFile(callStmt.args);
            return;
          }
          if (subName === "__LSET__" || subName === "__RSET__") {
            const varName = String(this.evaluate(callStmt.args[0]));
            const value = String(this.evaluate(callStmt.args[1]));
            const current = String(this.getVariable(varName));
            const len = current.length;
            if (subName === "__LSET__") {
              this.setVariable(varName, value.substring(0, len).padEnd(len));
            } else {
              this.setVariable(varName, value.substring(0, len).padStart(len));
            }
            return;
          }
          const sub = this.subRoutines.get(subName);
          if (sub) {
            const args = callStmt.args.map((a) => this.evaluate(a));
            this.callSubRoutineSync(sub, args, callStmt.args);
            return;
          }
          break;
        }
        case SyntaxType_default.Read:
          this.executeRead(stmt);
          break;
        case SyntaxType_default.ClearScreen: {
          const clsStmtS = stmt;
          const clsModeS = clsStmtS.mode ? Number(this.evaluate(clsStmtS.mode)) : 0;
          this.io.cls(clsModeS);
          if (clsModeS !== 1) {
            this.cursorRow = 1;
            this.cursorCol = 1;
            this.cursorPendingWrap = false;
          }
          if (clsModeS !== 2) {
            this.initScreenBuffer();
          }
          break;
        }
        case SyntaxType_default.End:
          throw new EndSignal();
        case SyntaxType_default.Label:
          break;
        case SyntaxType_default.SystemCommand:
          this.executeSystemCommandSync(stmt);
          break;
        case SyntaxType_default.OnGoto:
          this.executeOnGoto(stmt);
          break;
        case SyntaxType_default.Write:
          this.executeWrite(stmt);
          break;
        case SyntaxType_default.DefFn:
          this.registerDefFn(stmt);
          break;
        case SyntaxType_default.SelectCase:
          this.executeSelectSync(stmt);
          break;
        case SyntaxType_default.OpenFile:
          this.executeOpenFile(stmt);
          break;
        case SyntaxType_default.CloseFile:
          this.executeCloseFile(stmt);
          break;
        case SyntaxType_default.PrintFile:
          this.executePrintFile(stmt);
          break;
        case SyntaxType_default.InputFile:
        case SyntaxType_default.LineInputFile:
          this.executeInputFile(stmt);
          break;
        default:
          break;
      }
    }
    executeSelectSync(stmt) {
      const value = this.evaluate(stmt.expression);
      for (const caseClause of stmt.cases) {
        if (caseClause.isElse) {
          this.executeStatementsSync(caseClause.statements);
          return;
        }
        if (this.matchCaseTests(value, caseClause.tests)) {
          this.executeStatementsSync(caseClause.statements);
          return;
        }
      }
    }
    matchCaseTests(value, tests) {
      for (const test of tests) {
        switch (test.kind) {
          case "value":
            if (value === this.evaluate(test.expression)) return true;
            break;
          case "range": {
            const low = this.evaluate(test.low);
            const high = this.evaluate(test.high);
            if (typeof value === "number" && typeof low === "number" && typeof high === "number") {
              if (value >= low && value <= high) return true;
            } else {
              if (String(value) >= String(low) && String(value) <= String(high)) return true;
            }
            break;
          }
          case "comparison": {
            const caseVal = this.evaluate(test.expression);
            const v = typeof value === "number" ? value : String(value);
            const c = typeof caseVal === "number" ? caseVal : String(caseVal);
            switch (test.operator) {
              case "=":
                if (v === c) return true;
                break;
              case "<>":
                if (v !== c) return true;
                break;
              case "<":
                if (v < c) return true;
                break;
              case ">":
                if (v > c) return true;
                break;
              case "<=":
                if (v <= c) return true;
                break;
              case ">=":
                if (v >= c) return true;
                break;
            }
            break;
          }
        }
      }
      return false;
    }
    executePrintSync(stmt) {
      if (stmt.formatString) {
        this.executePrintUsing(stmt);
        return;
      }
      let output = "";
      for (const expr of stmt.expressions) {
        const value = this.evaluate(expr);
        if (typeof value === "number") {
          output += (value >= 0 ? " " : "") + value.toString() + " ";
        } else if (value === "	") {
          const tabWidth = 14;
          const col = this.cursorCol - 1 + output.length;
          const spaces = tabWidth - col % tabWidth;
          output += " ".repeat(spaces);
        } else {
          output += value.toString();
        }
      }
      if (stmt.newline) output += "\n";
      this.io.print(output);
      this.updateCursorFromPrint(output);
    }
    executeIfSync(stmt) {
      if (this.isTruthy(this.evaluate(stmt.condition))) {
        this.executeStatementsSync(stmt.thenStatements);
        return;
      }
      for (const clause of stmt.elseIfClauses) {
        if (this.isTruthy(this.evaluate(clause.condition))) {
          this.executeStatementsSync(clause.statements);
          return;
        }
      }
      if (stmt.elseStatements.length > 0) {
        this.executeStatementsSync(stmt.elseStatements);
      }
    }
    executeForSync(stmt) {
      const startVal = this.evaluateNumber(stmt.start);
      const endVal = this.evaluateNumber(stmt.end);
      const stepVal = stmt.step ? this.evaluateNumber(stmt.step) : 1;
      if (stepVal === 0) throw this.runtimeError("Illegal function call", stmt.line);
      this.setVariable(stmt.variable, startVal);
      let iterations = 0;
      while (true) {
        if (++iterations > _Interpreter.SYNC_LOOP_LIMIT) {
          throw this.runtimeError("Loop limit exceeded", stmt.line);
        }
        this.statementCounter += LOOP_OVERHEAD;
        const current = this.getVariable(stmt.variable);
        if (stepVal > 0 && current > endVal) break;
        if (stepVal < 0 && current < endVal) break;
        try {
          this.executeStatementsSync(stmt.statements);
        } catch (e) {
          if (e instanceof GotoSignal && e.target === "__EXIT_FOR__") break;
          throw e;
        }
        this.setVariable(stmt.variable, this.getVariable(stmt.variable) + stepVal);
      }
    }
    executeLoopSync(stmt) {
      switch (stmt.loopType) {
        case LoopStatementType_default.While:
        case LoopStatementType_default.DoWhile:
          while (this.isTruthy(this.evaluate(stmt.condition))) {
            try {
              this.executeStatementsSync(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") return;
              throw e;
            }
          }
          break;
        case LoopStatementType_default.DoUntil:
          while (!this.isTruthy(this.evaluate(stmt.condition))) {
            try {
              this.executeStatementsSync(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") return;
              throw e;
            }
          }
          break;
        case LoopStatementType_default.LoopWhile:
          do {
            try {
              this.executeStatementsSync(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") return;
              throw e;
            }
          } while (this.isTruthy(this.evaluate(stmt.condition)));
          break;
        case LoopStatementType_default.LoopUntil:
          do {
            try {
              this.executeStatementsSync(stmt.statements);
            } catch (e) {
              if (e instanceof GotoSignal && e.target === "__EXIT_DO__") return;
              throw e;
            }
          } while (!this.isTruthy(this.evaluate(stmt.condition)));
          break;
      }
    }
    executeStatementsSync(stmts) {
      for (const stmt of stmts) {
        this.executeStatementSync(stmt);
      }
    }
    callSubRoutineSync(sub, args, argExprs) {
      const arrayAliases = this.setupArrayAliases(sub, argExprs);
      const scope = /* @__PURE__ */ new Map();
      for (let i = 0; i < sub.parameters.length; i++) {
        scope.set(sub.parameters[i].name.toUpperCase(), args[i] ?? 0);
      }
      this.localVarsStack.push(scope);
      try {
        this.executeStatementsSync(sub.statements);
      } catch (e) {
        if (e instanceof GotoSignal && e.target === "__EXIT_SUB__") {
        } else throw e;
      } finally {
        this.localVarsStack.pop();
        if (argExprs) {
          this.writeBackByRef(sub, scope, argExprs);
        }
        this.removeArrayAliases(arrayAliases);
      }
    }
    executeSystemCommandSync(cmd) {
      const args = cmd.args.map((a) => this.evaluate(a));
      switch (cmd.commandType) {
        case SystemCommandType_default.Screen:
          this.io.screen(Number(args[0]) || 0);
          break;
        case SystemCommandType_default.Color: {
          const fgA = args[0], bgA = args.length > 1 ? args[1] : void 0;
          if (fgA !== void 0 && fgA !== null) this.currentFgColor = Number(fgA);
          if (bgA !== void 0 && bgA !== null) this.currentBgColor = Number(bgA);
          this.io.color(this.currentFgColor, bgA !== void 0 && bgA !== null ? this.currentBgColor : void 0);
          break;
        }
        case SystemCommandType_default.Locate: {
          const row = args.length >= 1 && args[0] !== void 0 && args[0] !== null ? Math.round(Number(args[0])) : this.cursorRow;
          const col = args.length >= 2 && args[1] !== void 0 && args[1] !== null ? Math.round(Number(args[1])) : this.cursorCol;
          this.io.locate(row, col);
          this.cursorRow = row;
          this.cursorCol = col;
          this.cursorPendingWrap = false;
          break;
        }
        case SystemCommandType_default.Sound:
          this.io.sound(Number(args[0]) || 440, Number(args[1]) || 1);
          break;
        case SystemCommandType_default.Play:
          this.io.play(String(args[0]));
          break;
        case SystemCommandType_default.Beep:
          this.io.beep();
          break;
        case SystemCommandType_default.Randomize:
          this.rngSeed = Number(args[0]) || Date.now();
          MathFunctions.setSeed(this.rngSeed);
          break;
        case SystemCommandType_default.Line:
          if (args.length >= 5) {
            const style = args.length >= 6 ? String(args[5]) : void 0;
            this.io.line(
              this.mapX(Number(args[0])),
              this.mapY(Number(args[1])),
              this.mapX(Number(args[2])),
              this.mapY(Number(args[3])),
              Number(args[4]),
              style
            );
          }
          break;
        case SystemCommandType_default.Circle: {
          if (args.length >= 4) {
            const rawStart = args.length >= 5 ? args[4] : void 0;
            const rawEnd = args.length >= 6 ? args[5] : void 0;
            const rawAspect = args.length >= 7 ? args[6] : void 0;
            const start = rawStart !== void 0 && rawStart !== null ? Number(rawStart) : void 0;
            const end = rawEnd !== void 0 && rawEnd !== null ? Number(rawEnd) : void 0;
            const aspect = rawAspect !== void 0 && rawAspect !== null ? Number(rawAspect) : void 0;
            const cx = this.mapX(Number(args[0]));
            const cy = this.mapY(Number(args[1]));
            const r = this.windowCoords ? Math.abs(Number(args[2]) / (this.windowCoords.x2 - this.windowCoords.x1) * (this.io.getScreenWidth?.() ?? 640)) : Number(args[2]);
            this.io.circle(cx, cy, r, Number(args[3]), start, end, aspect);
          }
          break;
        }
        case SystemCommandType_default.Paint: {
          if (args.length >= 3) {
            const borderC = args.length >= 4 ? Number(args[3]) : void 0;
            this.io.paint(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]), borderC);
          }
          break;
        }
        case SystemCommandType_default.Pset:
          if (args.length >= 3) this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), Number(args[2]));
          break;
        case SystemCommandType_default.Preset:
          this.io.pset(this.mapX(Number(args[0])), this.mapY(Number(args[1])), args.length >= 3 ? Number(args[2]) : 0);
          break;
        case SystemCommandType_default.Palette:
          if (args.length >= 2) this.io.palette(Number(args[0]), Number(args[1]));
          break;
        case SystemCommandType_default.Poke:
          break;
        case SystemCommandType_default.Width:
          if (args.length >= 1) this.io.width(Number(args[0]), args.length >= 2 ? Number(args[1]) : void 0);
          break;
        case SystemCommandType_default.View:
          if (args.length >= 2) this.io.viewPrint(Number(args[0]), Number(args[1]));
          else if (args.length === 0) this.io.viewPrint();
          break;
        case SystemCommandType_default.Get: {
          if (cmd.args.length >= 5) {
            const x1 = Number(args[0]);
            const y1 = Number(args[1]);
            const x2 = Number(args[2]);
            const y2 = Number(args[3]);
            const arrayExpr = cmd.args[4];
            const arrayName = arrayExpr.name ?? String(args[4]);
            const spriteData = this.io.getSprite(x1, y1, x2, y2);
            const key = arrayName.toUpperCase();
            const arr = { dimensions: [spriteData.length], data: spriteData };
            this.arrays.set(key, arr);
          }
          break;
        }
        case SystemCommandType_default.Put: {
          if (cmd.args.length >= 3) {
            const px = Number(args[0]);
            const py = Number(args[1]);
            const arrayExpr = cmd.args[2];
            const arrayName = arrayExpr.name ?? String(args[2]);
            const action = cmd.args.length >= 4 ? String(args[3]) : "XOR";
            const key = arrayName.toUpperCase();
            const arr = this.arrays.get(key);
            if (arr) {
              this.io.putSprite(px, py, arr.data.map(Number), action);
            }
          }
          break;
        }
        case SystemCommandType_default.Sleep:
          break;
        case SystemCommandType_default.Window:
          if (args.length >= 4) {
            this.windowCoords = {
              x1: Number(args[0]),
              y1: Number(args[1]),
              x2: Number(args[2]),
              y2: Number(args[3])
            };
          } else {
            this.windowCoords = null;
          }
          break;
        default:
          break;
      }
    }
    // ── Variable management ────────────────────────────────────
    getVariable(name) {
      const key = name.toUpperCase();
      if (this.localVarsStack.length > 0 && (this.sharedVars.has(key) || this.dimSharedVars.has(key))) {
        if (this.globalVars.has(key)) return this.globalVars.get(key);
        return this.isStringVariable(name) ? "" : 0;
      }
      for (let i = this.localVarsStack.length - 1; i >= 0; i--) {
        const scope = this.localVarsStack[i];
        if (scope.has(key)) {
          return scope.get(key);
        }
      }
      if (this.globalVars.has(key)) {
        return this.globalVars.get(key);
      }
      return this.isStringVariable(name) ? "" : 0;
    }
    setVariable(name, value) {
      const key = name.toUpperCase();
      if (typeof value === "number" && this.defIntLetters.size > 0) {
        const lastChar = key[key.length - 1];
        const hasTypeSuffix = lastChar === "$" || lastChar === "#" || lastChar === "!" || lastChar === "&" || lastChar === "%";
        if (!hasTypeSuffix) {
          const dotIdx = key.indexOf(".");
          const baseName = dotIdx >= 0 ? key.substring(dotIdx + 1) : key;
          const firstLetter = baseName[0];
          if (firstLetter && this.defIntLetters.has(firstLetter)) {
            value = Math.round(value);
          }
        }
      }
      if (this.localVarsStack.length > 0 && (this.sharedVars.has(key) || this.dimSharedVars.has(key))) {
        this.globalVars.set(key, value);
        return;
      }
      for (let i = this.localVarsStack.length - 1; i >= 0; i--) {
        const scope = this.localVarsStack[i];
        if (scope.has(key)) {
          scope.set(key, value);
          return;
        }
      }
      if (this.localVarsStack.length > 0) {
        this.localVarsStack[this.localVarsStack.length - 1].set(key, value);
        return;
      }
      this.globalVars.set(key, value);
    }
    autoCreateArray(name, indices) {
      const key = name.toUpperCase();
      const dims = indices.map((i) => Math.max(i + 1, 11));
      let totalSize = 1;
      for (const d of dims) totalSize *= d;
      const defaultValue = this.isStringVariable(name) ? "" : 0;
      const arr = { dimensions: dims, data: new Array(totalSize).fill(defaultValue) };
      this.arrays.set(key, arr);
      return arr;
    }
    getArrayElement(name, indices) {
      const key = name.toUpperCase();
      const arr = this.arrays.get(key) ?? this.autoCreateArray(name, indices);
      return this.getArrayElementFromArr(arr, indices);
    }
    getArrayElementFromArr(arr, indices) {
      const idx = this.computeArrayIndex(arr, indices);
      return arr.data[idx] ?? 0;
    }
    setArrayElement(name, indices, value) {
      const key = name.toUpperCase();
      if (typeof value === "number" && this.defIntLetters.size > 0) {
        const lastChar = key[key.length - 1];
        const hasTypeSuffix = lastChar === "$" || lastChar === "#" || lastChar === "!" || lastChar === "&" || lastChar === "%";
        if (!hasTypeSuffix && key[0] && this.defIntLetters.has(key[0])) {
          value = Math.round(value);
        }
      }
      const arr = this.arrays.get(key) ?? this.autoCreateArray(name, indices);
      const idx = this.computeArrayIndex(arr, indices);
      arr.data[idx] = value;
    }
    computeArrayIndex(arr, indices) {
      if (indices.length === 0) return 0;
      if (indices.length !== arr.dimensions.length) {
        throw this.runtimeError(`Wrong number of dimensions: expected ${arr.dimensions.length}, got ${indices.length}`);
      }
      let idx = 0;
      let multiplier = 1;
      for (let i = indices.length - 1; i >= 0; i--) {
        const lowerBound = arr.lowerBounds?.[i] ?? this.optionBase;
        const adjusted = indices[i] - lowerBound;
        if (adjusted < 0 || adjusted >= arr.dimensions[i]) {
          throw this.runtimeError(`Subscript out of range: index ${indices[i]} in dimension ${i + 1} (bounds ${lowerBound} to ${lowerBound + arr.dimensions[i] - 1})`);
        }
        idx += adjusted * multiplier;
        multiplier *= arr.dimensions[i];
      }
      return idx;
    }
    isStringVariable(name) {
      return name.endsWith("$");
    }
    isTruthy(value) {
      if (typeof value === "number") return value !== 0;
      if (typeof value === "string") return value.length > 0;
      return false;
    }
    // ── DATA collection ────────────────────────────────────────
    collectData(stmts) {
      for (const stmt of stmts) {
        if (stmt.syntaxType === SyntaxType_default.Label) {
          const label = String(stmt.label).toUpperCase();
          this.dataLabelMap.set(label, this.dataValues.length);
        }
        if (stmt.syntaxType === SyntaxType_default.Data) {
          this.dataValues.push(...stmt.values);
        }
        if (stmt.syntaxType === SyntaxType_default.IfStatement) {
          const ifStmt = stmt;
          this.collectData(ifStmt.thenStatements);
          for (const clause of ifStmt.elseIfClauses) {
            this.collectData(clause.statements);
          }
          this.collectData(ifStmt.elseStatements);
        }
        if (stmt.syntaxType === SyntaxType_default.ForLoop) {
          this.collectData(stmt.statements);
        }
        if (stmt.syntaxType === SyntaxType_default.Loop) {
          this.collectData(stmt.statements);
        }
      }
    }
    // ── File I/O ─────────────────────────────────────────────────
    async executeOpenFile(stmt) {
      const fileName = String(await this.evaluateAsync(stmt.fileName));
      const fileNum = await this.evaluateNumberAsync(stmt.fileNumber);
      const mode = stmt.mode;
      if (this.fileChannels.has(fileNum)) {
        throw this.runtimeError(`File #${fileNum} is already open`);
      }
      const recordLength = stmt.recordLength ? this.evaluateNumber(stmt.recordLength) : 128;
      const channel = {
        mode,
        name: fileName,
        data: [],
        position: 0,
        output: [],
        recordLength,
        binaryData: new Uint8Array(0),
        fields: []
      };
      if (mode === "INPUT") {
        const existing = this.virtualFiles.get(fileName);
        if (existing !== void 0) {
          channel.data = existing.split("\n");
          if (channel.data.length > 0 && channel.data[channel.data.length - 1] === "") {
            channel.data.pop();
          }
        }
      } else if (mode === "APPEND") {
        const existing = this.virtualFiles.get(fileName);
        if (existing !== void 0) {
          channel.output = existing.split("\n");
          if (channel.output.length > 0 && channel.output[channel.output.length - 1] === "") {
            channel.output.pop();
          }
        }
      } else if (mode === "RANDOM" || mode === "BINARY") {
        const existing = this.virtualFiles.get(fileName);
        if (existing !== void 0) {
          const encoder = new TextEncoder();
          channel.binaryData = encoder.encode(existing);
        }
      }
      this.fileChannels.set(fileNum, channel);
    }
    executeCloseFile(stmt) {
      if (stmt.fileNumbers.length === 0) {
        for (const [num, channel] of this.fileChannels) {
          this.flushFileChannel(channel);
        }
        this.fileChannels.clear();
        return;
      }
      for (const expr of stmt.fileNumbers) {
        const fileNum = this.evaluateNumber(expr);
        const channel = this.fileChannels.get(fileNum);
        if (channel) {
          this.flushFileChannel(channel);
          this.fileChannels.delete(fileNum);
        }
      }
    }
    async executePrintFile(stmt) {
      const fileNum = this.evaluateNumber(stmt.fileNumber);
      const channel = this.fileChannels.get(fileNum);
      if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
      if (channel.mode === "INPUT") throw this.runtimeError(`File #${fileNum} is open for INPUT`);
      if (stmt.formatString) {
        const format = String(await this.evaluateAsync(stmt.formatString));
        const values = await this.evaluateAllAsync(stmt.expressions);
        channel.output.push(this.formatUsing(format, values));
      } else {
        let output = "";
        for (const expr of stmt.expressions) {
          const val = await this.evaluateAsync(expr);
          if (val === "	") {
            const tabWidth = 14;
            const spaces = tabWidth - output.length % tabWidth;
            output += " ".repeat(spaces);
          } else if (typeof val === "number") {
            output += (val >= 0 ? " " : "") + val.toString() + " ";
          } else {
            output += String(val);
          }
        }
        channel.output.push(output);
      }
    }
    executeInputFile(stmt) {
      const fileNum = this.evaluateNumber(stmt.fileNumber);
      const channel = this.fileChannels.get(fileNum);
      if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
      if (channel.mode !== "INPUT") throw this.runtimeError(`File #${fileNum} is not open for INPUT`);
      if (stmt.isLineInput) {
        if (channel.position >= channel.data.length) {
          throw this.runtimeError("Input past end of file");
        }
        const line = channel.data[channel.position++];
        this.setVariable(stmt.variables[0], this.isStringVariable(stmt.variables[0]) ? line : parseFloat(line) || 0);
      } else {
        if (channel.position >= channel.data.length) {
          throw this.runtimeError("Input past end of file");
        }
        const line = channel.data[channel.position++];
        const parts = line.split(",");
        for (let i = 0; i < stmt.variables.length; i++) {
          const varName = stmt.variables[i];
          const val = (parts[i] ?? "").trim();
          if (this.isStringVariable(varName)) {
            this.setVariable(varName, val.replace(/^"|"$/g, ""));
          } else {
            this.setVariable(varName, parseFloat(val) || 0);
          }
        }
      }
    }
    flushFileChannel(channel) {
      if (channel.mode === "OUTPUT" || channel.mode === "APPEND") {
        this.virtualFiles.set(channel.name, channel.output.join("\n") + (channel.output.length > 0 ? "\n" : ""));
      } else if (channel.mode === "RANDOM" || channel.mode === "BINARY") {
        const decoder = new TextDecoder();
        this.virtualFiles.set(channel.name, decoder.decode(channel.binaryData));
      }
    }
    executeField(args) {
      const fileNum = this.evaluateNumber(args[0]);
      const channel = this.fileChannels.get(fileNum);
      if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
      if (channel.mode !== "RANDOM") throw this.runtimeError(`FIELD requires RANDOM mode`);
      channel.fields = [];
      for (let i = 1; i < args.length; i += 2) {
        const width = this.evaluateNumber(args[i]);
        const varName = String(this.evaluate(args[i + 1])).toUpperCase();
        channel.fields.push({ width, varName });
        this.setVariable(varName, " ".repeat(width));
      }
    }
    executeGetFile(args) {
      const fileNum = this.evaluateNumber(args[0]);
      const channel = this.fileChannels.get(fileNum);
      if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
      if (channel.mode === "RANDOM") {
        const recNum = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
        const offset = (recNum - 1) * channel.recordLength;
        channel.position = recNum;
        for (const field of channel.fields) {
          let value = "";
          for (let i = 0; i < field.width; i++) {
            const byteIndex = offset + this.fieldOffset(channel, field.varName) + i;
            value += byteIndex < channel.binaryData.length ? String.fromCharCode(channel.binaryData[byteIndex]) : " ";
          }
          this.setVariable(field.varName, value);
        }
      } else if (channel.mode === "BINARY") {
        const pos = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
        channel.position = pos;
      }
    }
    executePutFile(args) {
      const fileNum = this.evaluateNumber(args[0]);
      const channel = this.fileChannels.get(fileNum);
      if (!channel) throw this.runtimeError(`File #${fileNum} is not open`);
      if (channel.mode === "RANDOM") {
        const recNum = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
        const offset = (recNum - 1) * channel.recordLength;
        channel.position = recNum;
        const neededSize = offset + channel.recordLength;
        if (channel.binaryData.length < neededSize) {
          const newData = new Uint8Array(neededSize);
          newData.set(channel.binaryData);
          for (let i = channel.binaryData.length; i < neededSize; i++) newData[i] = 32;
          channel.binaryData = newData;
        }
        for (const field of channel.fields) {
          const value = String(this.getVariable(field.varName));
          const fieldOffset = this.fieldOffset(channel, field.varName);
          for (let i = 0; i < field.width; i++) {
            channel.binaryData[offset + fieldOffset + i] = i < value.length ? value.charCodeAt(i) : 32;
          }
        }
      } else if (channel.mode === "BINARY") {
        const pos = args.length > 1 ? this.evaluateNumber(args[1]) : channel.position + 1;
        channel.position = pos;
      }
    }
    // ── Screen buffer ──
    initScreenBuffer() {
      this.screenBuffer = [];
      for (let r = 0; r < this.screenRows; r++) {
        const row = [];
        for (let c = 0; c < this.screenCols; c++) {
          row.push({ char: 32, attr: 7 });
        }
        this.screenBuffer.push(row);
      }
    }
    writeToScreenBuffer(row, col, charCode) {
      if (!this.screenBuffer.length) this.initScreenBuffer();
      const r = row - 1;
      const c = col - 1;
      if (r >= 0 && r < this.screenRows && c >= 0 && c < this.screenCols) {
        const attr = this.currentBgColor << 4 | this.currentFgColor;
        this.screenBuffer[r][c] = { char: charCode, attr };
      }
    }
    // ── WINDOW coordinate mapping ──
    mapX(logicalX) {
      if (!this.windowCoords) return logicalX;
      const { x1, x2 } = this.windowCoords;
      const physWidth = this.io.getScreenWidth?.() ?? 640;
      return Math.round((logicalX - x1) / (x2 - x1) * (physWidth - 1));
    }
    mapY(logicalY) {
      if (!this.windowCoords) return logicalY;
      const { y1, y2 } = this.windowCoords;
      const physHeight = this.io.getScreenHeight?.() ?? 400;
      return Math.round((1 - (logicalY - y1) / (y2 - y1)) * (physHeight - 1));
    }
    fieldOffset(channel, varName) {
      let offset = 0;
      for (const field of channel.fields) {
        if (field.varName === varName) return offset;
        offset += field.width;
      }
      return 0;
    }
    // ── Built-in function registry ─────────────────────────────
    createBuiltins() {
      const fns = /* @__PURE__ */ new Map();
      fns.set("ABS", (n) => MathFunctions.abs(Number(n)));
      fns.set("ATN", (n) => MathFunctions.atn(Number(n)));
      fns.set("COS", (n) => MathFunctions.cos(Number(n)));
      fns.set("SIN", (n) => MathFunctions.sin(Number(n)));
      fns.set("TAN", (n) => MathFunctions.tan(Number(n)));
      fns.set("SQR", (n) => MathFunctions.sqr(Number(n)));
      fns.set("INT", (n) => MathFunctions.int(Number(n)));
      fns.set("FIX", (n) => MathFunctions.fix(Number(n)));
      fns.set("SGN", (n) => MathFunctions.sgn(Number(n)));
      fns.set("LOG", (n) => MathFunctions.log(Number(n)));
      fns.set("EXP", (n) => MathFunctions.exp(Number(n)));
      fns.set("RND", (n) => MathFunctions.rnd(Number(n ?? 1)));
      fns.set("CINT", (n) => MathFunctions.cint(Number(n)));
      fns.set("CLNG", (n) => Math.round(Number(n)));
      fns.set("CSNG", (n) => Number(n));
      fns.set("CDBL", (n) => Number(n));
      fns.set("LEN", (s) => StringFunctions.len(String(s)));
      fns.set("LEFT$", (s, n) => StringFunctions.left(String(s), Number(n)));
      fns.set("RIGHT$", (s, n) => StringFunctions.right(String(s), Number(n)));
      fns.set("MID$", (s, start, len) => {
        if (len !== void 0) {
          return StringFunctions.mid(String(s), Number(start), Number(len));
        }
        return StringFunctions.mid(String(s), Number(start));
      });
      fns.set("INSTR", (...args) => {
        if (args.length === 3) {
          return StringFunctions.instr(Number(args[0]), String(args[1]), String(args[2]));
        }
        return StringFunctions.instr(String(args[0]), String(args[1]));
      });
      fns.set("LTRIM$", (s) => StringFunctions.ltrim(String(s)));
      fns.set("RTRIM$", (s) => StringFunctions.rtrim(String(s)));
      fns.set("UCASE$", (s) => StringFunctions.ucase(String(s)));
      fns.set("LCASE$", (s) => StringFunctions.lcase(String(s)));
      fns.set("STR$", (n) => StringFunctions.str(Number(n)));
      fns.set("VAL", (s) => StringFunctions.val(String(s)));
      fns.set("CHR$", (n) => StringFunctions.chr(Number(n)));
      fns.set("ASC", (s) => StringFunctions.asc(String(s)));
      fns.set("STRING$", (n, c) => StringFunctions.string$(Number(n), typeof c === "number" ? c : String(c)));
      fns.set("SPACE$", (n) => StringFunctions.space(Number(n)));
      fns.set("LEFT", fns.get("LEFT$"));
      fns.set("RIGHT", fns.get("RIGHT$"));
      fns.set("MID", fns.get("MID$"));
      fns.set("LTRIM", fns.get("LTRIM$"));
      fns.set("RTRIM", fns.get("RTRIM$"));
      fns.set("UCASE", fns.get("UCASE$"));
      fns.set("LCASE", fns.get("LCASE$"));
      fns.set("STR", fns.get("STR$"));
      fns.set("CHR", fns.get("CHR$"));
      fns.set("STRING", fns.get("STRING$"));
      fns.set("SPACE", fns.get("SPACE$"));
      fns.set("TIMER", () => this.getSimulatedTimer());
      fns.set("INKEY$", () => this.io.inkey());
      fns.set("INKEY", () => this.io.inkey());
      fns.set("INPUT$", (n) => {
        const count = Math.trunc(Number(n));
        let result = "";
        for (let i = 0; i < count; i++) {
          const ch = this.io.inkey();
          if (ch) result += ch;
          else break;
        }
        return result;
      });
      fns.set("POINT", (x, y) => this.io.point(Number(x), Number(y)));
      fns.set("PEEK", () => 0);
      fns.set("LBOUND", (...args) => {
        const name = String(args[0]).toUpperCase();
        const arr = this.arrays.get(name);
        if (!arr) return this.optionBase;
        const dim = args.length > 1 ? Number(args[1]) - 1 : 0;
        if (dim < 0 || dim >= arr.dimensions.length) return this.optionBase;
        return arr.lowerBounds?.[dim] ?? this.optionBase;
      });
      fns.set("UBOUND", (...args) => {
        const name = String(args[0]).toUpperCase();
        const arr = this.arrays.get(name);
        if (!arr) return 0;
        const dim = args.length > 1 ? Number(args[1]) - 1 : 0;
        const lowerBound = arr.lowerBounds?.[dim] ?? this.optionBase;
        return lowerBound + (arr.dimensions[dim] ?? 0) - 1;
      });
      fns.set("TAB", (n) => {
        const spaces = Math.max(0, Number(n) - 1);
        return " ".repeat(spaces);
      });
      fns.set("SPC", (n) => " ".repeat(Number(n)));
      fns.set("ERR", () => this.lastError?.code ?? 0);
      fns.set("ERL", () => this.lastError?.line ?? 0);
      fns.set("HEX$", (n) => Math.trunc(Number(n)).toString(16).toUpperCase());
      fns.set("HEX", fns.get("HEX$"));
      fns.set("OCT$", (n) => Math.trunc(Number(n)).toString(8));
      fns.set("OCT", fns.get("OCT$"));
      fns.set("DATE$", () => {
        const d = /* @__PURE__ */ new Date();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        const yyyy = d.getFullYear();
        return `${mm}-${dd}-${yyyy}`;
      });
      fns.set("DATE", fns.get("DATE$"));
      fns.set("TIME$", () => {
        const d = /* @__PURE__ */ new Date();
        const hh = String(d.getHours()).padStart(2, "0");
        const mm = String(d.getMinutes()).padStart(2, "0");
        const ss = String(d.getSeconds()).padStart(2, "0");
        return `${hh}:${mm}:${ss}`;
      });
      fns.set("TIME", fns.get("TIME$"));
      fns.set("CSRLIN", () => this.cursorRow);
      fns.set("POS", () => this.cursorCol);
      fns.set("FREEFILE", () => {
        for (let i = 1; i <= 255; i++) {
          if (!this.fileChannels.has(i)) return i;
        }
        return 0;
      });
      fns.set("EOF", (n) => {
        const ch = this.fileChannels.get(Number(n));
        if (!ch) return -1;
        return ch.position >= ch.data.length ? -1 : 0;
      });
      fns.set("LOF", (n) => {
        const ch = this.fileChannels.get(Number(n));
        if (!ch) return 0;
        if (ch.mode === "RANDOM" || ch.mode === "BINARY") {
          return ch.binaryData.length;
        }
        return ch.data.join("\n").length;
      });
      fns.set("SEEK", (n) => {
        const ch = this.fileChannels.get(Number(n));
        if (!ch) return 0;
        return ch.position + 1;
      });
      fns.set("LOC", (n) => {
        const ch = this.fileChannels.get(Number(n));
        if (!ch) return 0;
        return ch.position;
      });
      fns.set("COMMAND$", () => "");
      fns.set("COMMAND", () => "");
      fns.set("ENVIRON$", () => "");
      fns.set("ENVIRON", () => "");
      fns.set("LPOS", () => 1);
      fns.set("FRE", () => 65536);
      fns.set("SADD", () => 0);
      fns.set("VARPTR", () => 0);
      fns.set("VARSEG", () => 0);
      fns.set("SETMEM", () => 0);
      fns.set("STRIG", () => 0);
      fns.set("PEN", () => 0);
      fns.set("PCOPY", () => 0);
      fns.set("MKI$", (n) => {
        const v = Math.trunc(Number(n));
        return String.fromCharCode(v & 255, v >> 8 & 255);
      });
      fns.set("MKL$", (n) => {
        const v = Math.trunc(Number(n));
        return String.fromCharCode(v & 255, v >> 8 & 255, v >> 16 & 255, v >> 24 & 255);
      });
      fns.set("MKS$", (n) => {
        const buf = new ArrayBuffer(4);
        new Float32Array(buf)[0] = Number(n);
        const bytes = new Uint8Array(buf);
        return String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
      });
      fns.set("MKD$", (n) => {
        const buf = new ArrayBuffer(8);
        new Float64Array(buf)[0] = Number(n);
        const bytes = new Uint8Array(buf);
        let s = "";
        for (let i = 0; i < 8; i++) s += String.fromCharCode(bytes[i]);
        return s;
      });
      fns.set("CVI", (s) => {
        const str = String(s);
        const lo = str.charCodeAt(0) || 0;
        const hi = str.charCodeAt(1) || 0;
        const v = lo | hi << 8;
        return v > 32767 ? v - 65536 : v;
      });
      fns.set("CVL", (s) => {
        const str = String(s);
        let v = 0;
        for (let i = 0; i < 4; i++) v |= (str.charCodeAt(i) || 0) << i * 8;
        return v | 0;
      });
      fns.set("CVS", (s) => {
        const str = String(s);
        const buf = new Uint8Array(4);
        for (let i = 0; i < 4; i++) buf[i] = str.charCodeAt(i) || 0;
        return new Float32Array(buf.buffer)[0];
      });
      fns.set("CVD", (s) => {
        const str = String(s);
        const buf = new Uint8Array(8);
        for (let i = 0; i < 8; i++) buf[i] = str.charCodeAt(i) || 0;
        return new Float64Array(buf.buffer)[0];
      });
      fns.set("MKI", fns.get("MKI$"));
      fns.set("MKL", fns.get("MKL$"));
      fns.set("MKS", fns.get("MKS$"));
      fns.set("MKD", fns.get("MKD$"));
      return fns;
    }
    executeDraw(cmdString) {
      let i = 0;
      const s = cmdString.toUpperCase();
      const readNum = () => {
        let neg = false;
        if (i < s.length && s[i] === "-") {
          neg = true;
          i++;
        } else if (i < s.length && s[i] === "+") {
          i++;
        }
        let num = 0;
        let hasDigit = false;
        while (i < s.length && s[i] >= "0" && s[i] <= "9") {
          num = num * 10 + (s.charCodeAt(i) - 48);
          i++;
          hasDigit = true;
        }
        return hasDigit ? neg ? -num : num : 1;
      };
      const dirs = {
        "U": [0, -1],
        "D": [0, 1],
        "L": [-1, 0],
        "R": [1, 0],
        "E": [1, -1],
        "F": [1, 1],
        "G": [-1, 1],
        "H": [-1, -1]
      };
      const rotateDir = (dx, dy) => {
        for (let r = 0; r < this.drawAngle; r++) {
          [dx, dy] = [-dy, dx];
        }
        return [dx, dy];
      };
      while (i < s.length) {
        while (i < s.length && (s[i] === " " || s[i] === ";")) i++;
        if (i >= s.length) break;
        let penUp = false;
        let returnToStart = false;
        while (i < s.length && (s[i] === "B" || s[i] === "N")) {
          if (s[i] === "B") {
            penUp = true;
            i++;
          }
          if (i < s.length && s[i] === "N") {
            returnToStart = true;
            i++;
          }
        }
        const cmd = s[i];
        i++;
        if (cmd in dirs) {
          const dist = readNum();
          const scaledDist = dist * this.drawScale / 4;
          let [dx, dy] = dirs[cmd];
          [dx, dy] = rotateDir(dx, dy);
          const endX = this.drawX + dx * scaledDist;
          const endY = this.drawY + dy * scaledDist;
          if (!penUp) {
            this.io.line(
              Math.round(this.drawX),
              Math.round(this.drawY),
              Math.round(endX),
              Math.round(endY),
              this.drawColor
            );
          }
          const saveX = this.drawX, saveY = this.drawY;
          this.drawX = endX;
          this.drawY = endY;
          if (returnToStart) {
            this.drawX = saveX;
            this.drawY = saveY;
          }
        } else if (cmd === "M") {
          const relative = i < s.length && (s[i] === "+" || s[i] === "-");
          const mx = readNum();
          if (i < s.length && s[i] === ",") i++;
          const my = readNum();
          const endX = relative ? this.drawX + mx : mx;
          const endY = relative ? this.drawY + my : my;
          if (!penUp) {
            this.io.line(
              Math.round(this.drawX),
              Math.round(this.drawY),
              Math.round(endX),
              Math.round(endY),
              this.drawColor
            );
          }
          const saveX = this.drawX, saveY = this.drawY;
          this.drawX = endX;
          this.drawY = endY;
          if (returnToStart) {
            this.drawX = saveX;
            this.drawY = saveY;
          }
        } else if (cmd === "C") {
          this.drawColor = readNum();
        } else if (cmd === "A") {
          this.drawAngle = readNum() % 4;
        } else if (cmd === "S") {
          this.drawScale = readNum();
        } else if (cmd === "T") {
          if (i < s.length && s[i] === "A") {
            i++;
            readNum();
          }
        }
      }
    }
  };
  _Interpreter.YIELD_INTERVAL_MS = 16;
  _Interpreter.SYNC_LOOP_LIMIT = 1e7;
  var Interpreter = _Interpreter;

  // src/RunResult.ts
  var RunResult = class _RunResult {
    constructor(errors = [], output = "") {
      this.errors = errors;
      this.output = output;
    }
    get hasErrors() {
      return this.errors.length > 0;
    }
    get firstError() {
      return this.errors[0] ?? null;
    }
    static success(output = "") {
      return new _RunResult([], output);
    }
    static fail(error) {
      return new _RunResult([error]);
    }
  };

  // src/ScriptError.ts
  var ScriptError = class _ScriptError {
    constructor(code, message, line = 0, col = 0) {
      this.code = code;
      this.message = message;
      this.line = line;
      this.col = col;
    }
    toString() {
      if (this.line > 0) {
        return `[${this.code}] Line ${this.line}, Col ${this.col}: ${this.message}`;
      }
      return `[${this.code}] ${this.message}`;
    }
    static parse(message, line, col) {
      return new _ScriptError("ParseError" /* ParseError */, message, line, col);
    }
    static runtime(message, line = 0) {
      return new _ScriptError("RuntimeError" /* RuntimeError */, message, line);
    }
    static fromError(err2) {
      if (err2 instanceof _ScriptError) return err2;
      const msg = err2 instanceof Error ? err2.message : String(err2);
      const parseMatch = msg.match(/^Parse error at line (\d+), col (\d+): (.+)$/);
      if (parseMatch) {
        return _ScriptError.parse(
          parseMatch[3],
          parseInt(parseMatch[1], 10),
          parseInt(parseMatch[2], 10)
        );
      }
      const lineMatch = msg.match(/^(.+) at line (\d+)$/);
      if (lineMatch) {
        return _ScriptError.runtime(lineMatch[1], parseInt(lineMatch[2], 10));
      }
      if (msg === "Program interrupted") {
        return new _ScriptError("Interrupted" /* Interrupted */, msg);
      }
      return _ScriptError.runtime(msg);
    }
  };

  // src/JBasic.ts
  var JBasic = class {
    constructor(io, dbg) {
      this.virtualFiles = /* @__PURE__ */ new Map();
      this.currentInterpreter = null;
      this.io = io ?? new ConsoleIO();
      this.dbg = dbg;
    }
    /** Signal the running interpreter to stop at the next yield point. */
    cancel() {
      this.currentInterpreter?.cancel();
    }
    setVirtualFile(name, content) {
      this.virtualFiles.set(name, content);
    }
    getVirtualFile(name) {
      return this.virtualFiles.get(name);
    }
    async execute(workspace) {
      if (!workspace.entryPoint) {
        return RunResult.fail(ScriptError.runtime("No entry point specified in workspace"));
      }
      const source = workspace.getFile(workspace.entryPoint);
      if (!source) {
        return RunResult.fail(ScriptError.runtime(`File not found: ${workspace.entryPoint}`));
      }
      return this.run(source);
    }
    async run(source) {
      try {
        const parser = new Parser(source);
        const module = parser.parse();
        const interpreter = new Interpreter(this.io, this.dbg);
        this.currentInterpreter = interpreter;
        for (const [name, content] of this.virtualFiles) {
          interpreter.setVirtualFile(name, content);
        }
        await interpreter.execute(module);
        this.virtualFiles = new Map(interpreter.getVirtualFiles());
        this.currentInterpreter = null;
        return RunResult.success();
      } catch (err2) {
        return RunResult.fail(ScriptError.fromError(err2));
      }
    }
  };

  // src/ScreenMode.ts
  var ScreenMode = {
    0: { width: 0, height: 0, colors: 16, textColumns: 80, textRows: 25 },
    1: { width: 320, height: 200, colors: 4, textColumns: 40, textRows: 25 },
    2: { width: 640, height: 200, colors: 2, textColumns: 80, textRows: 25 },
    7: { width: 320, height: 200, colors: 16, textColumns: 40, textRows: 25 },
    9: { width: 640, height: 350, colors: 16, textColumns: 80, textRows: 25 },
    12: { width: 640, height: 480, colors: 16, textColumns: 80, textRows: 25 },
    13: { width: 320, height: 200, colors: 256, textColumns: 40, textRows: 25 }
  };
  var ScreenMode_default = ScreenMode;

  // playground/BrowserIO.ts
  var BrowserIO = class {
    constructor(onPrint, onInput, onClear, screen, audio, onScreenMode) {
      this.onScreenMode = null;
      this.stopped = false;
      this.canvasScreen = null;
      this.audio = null;
      this.currentMode = 0;
      this.keyQueue = [];
      this.canvasTextActive = false;
      this.lastTimerValue = -1;
      this.onPrint = onPrint;
      this.onInput = onInput;
      this.onClear = onClear;
      this.canvasScreen = screen ?? null;
      this.audio = audio ?? null;
      this.onScreenMode = onScreenMode ?? null;
    }
    pushKey(key) {
      this.keyQueue.push(key);
    }
    stop() {
      this.stopped = true;
    }
    checkStopped() {
      if (this.stopped) {
        throw new Error("Program interrupted");
      }
    }
    activateCanvasText() {
      if (!this.canvasTextActive && this.canvasScreen) {
        this.canvasTextActive = true;
        if (this.currentMode === 0) {
          const modeInfo = ScreenMode_default[0];
          if (modeInfo) this.canvasScreen.setMode(modeInfo);
        }
        if (this.onScreenMode) this.onScreenMode(this.currentMode);
      }
    }
    print(text) {
      this.checkStopped();
      if (this.canvasTextActive || this.currentMode > 0) {
        if (this.canvasScreen) this.canvasScreen.print(text);
      } else {
        this.onPrint(text);
      }
    }
    async input(prompt) {
      this.checkStopped();
      if ((this.canvasTextActive || this.currentMode > 0) && this.canvasScreen) {
        this.canvasScreen.print(prompt);
        return this.collectCanvasInput();
      }
      return this.onInput(prompt);
    }
    async collectCanvasInput() {
      let buffer = "";
      while (true) {
        this.checkStopped();
        if (this.keyQueue.length > 0) {
          const key = this.keyQueue.shift();
          if (key === "\r") {
            if (this.canvasScreen) this.canvasScreen.print("\n");
            return buffer;
          } else if (key === "\b") {
            if (buffer.length > 0) {
              buffer = buffer.slice(0, -1);
              if (this.canvasScreen) this.canvasScreen.backspace();
            }
          } else if (key.length === 1 && key.charCodeAt(0) >= 32) {
            buffer += key;
            if (this.canvasScreen) this.canvasScreen.print(key);
          }
        }
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
    }
    cls(mode) {
      if (this.canvasTextActive || this.currentMode > 0) {
        if (this.canvasScreen) this.canvasScreen.cls(mode);
      }
      if (mode !== 1) {
        this.onClear();
      }
    }
    locate(row, col) {
      this.activateCanvasText();
      if (this.canvasScreen) this.canvasScreen.locate(row, col);
    }
    color(fg, bg) {
      this.activateCanvasText();
      if (this.canvasScreen) this.canvasScreen.color(fg, bg);
    }
    screen(mode) {
      this.currentMode = mode;
      this.canvasTextActive = true;
      if (this.canvasScreen) {
        const modeInfo = ScreenMode_default[mode];
        if (modeInfo) {
          this.canvasScreen.setMode(modeInfo);
        }
      }
      if (this.onScreenMode) this.onScreenMode(mode);
    }
    sound(freq, duration) {
      if (this.audio) this.audio.play(freq, duration);
    }
    play(musicString) {
      if (this.audio) this.audio.playMML(musicString);
    }
    beep() {
      if (this.audio) this.audio.beep();
    }
    async sleep(seconds) {
      this.checkStopped();
      if (seconds === 0) {
        return new Promise((resolve, reject) => {
          const check = setInterval(() => {
            if (this.stopped) {
              clearInterval(check);
              reject(new Error("Program interrupted"));
            } else if (this.keyQueue.length > 0) {
              this.keyQueue.shift();
              clearInterval(check);
              resolve();
            }
          }, 16);
        });
      }
      return new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, seconds * 1e3);
        const check = setInterval(() => {
          if (this.stopped) {
            clearTimeout(timer);
            clearInterval(check);
            reject(new Error("Program interrupted"));
          }
        }, 50);
        setTimeout(() => clearInterval(check), seconds * 1e3 + 100);
      });
    }
    setPixel(x, y, c) {
      if (this.canvasScreen) this.canvasScreen.setPixel(x, y, c);
    }
    line(x1, y1, x2, y2, c, style) {
      if (this.canvasScreen) this.canvasScreen.line(x1, y1, x2, y2, c, style);
    }
    circle(x, y, r, c, start, end, aspect) {
      if (this.canvasScreen) this.canvasScreen.circle(x, y, r, c, start, end, aspect);
    }
    paint(x, y, c, borderColor) {
      if (this.canvasScreen) this.canvasScreen.paint(x, y, c, borderColor);
    }
    pset(x, y, c) {
      if (this.canvasScreen) this.canvasScreen.setPixel(x, y, c);
    }
    palette(attr, c) {
      if (this.canvasScreen) this.canvasScreen.setPalette(attr, c);
    }
    randomize(_seed) {
    }
    inkey() {
      return this.keyQueue.shift() ?? "";
    }
    timer() {
      const now = /* @__PURE__ */ new Date();
      let secs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1e3;
      secs = Math.round(secs * 18.2) / 18.2;
      if (secs <= this.lastTimerValue) secs = this.lastTimerValue + 1 / 18.2;
      this.lastTimerValue = secs;
      return secs;
    }
    point(x, y) {
      if (this.canvasScreen) return this.canvasScreen.point(x, y);
      return 0;
    }
    getSprite(x1, y1, x2, y2) {
      if (this.canvasScreen) return this.canvasScreen.getSprite(x1, y1, x2, y2);
      return [];
    }
    putSprite(x, y, data, action) {
      if (this.canvasScreen) this.canvasScreen.putSprite(x, y, data, action);
    }
    viewPrint(top, bottom) {
      this.activateCanvasText();
      if (this.canvasScreen) this.canvasScreen.viewPrint(top, bottom);
    }
    width(cols, rows) {
      this.activateCanvasText();
      if (this.canvasScreen) this.canvasScreen.setTextSize(cols, rows);
    }
  };

  // src/Screen.ts
  var Screen = class {
  };

  // src/browser/CanvasScreen.ts
  var EGA_PALETTE = [
    "#000000",
    // 0: Black
    "#0000AA",
    // 1: Blue
    "#00AA00",
    // 2: Green
    "#00AAAA",
    // 3: Cyan
    "#AA0000",
    // 4: Red
    "#AA00AA",
    // 5: Magenta
    "#AA5500",
    // 6: Brown
    "#AAAAAA",
    // 7: Light Gray
    "#555555",
    // 8: Dark Gray
    "#5555FF",
    // 9: Light Blue
    "#55FF55",
    // 10: Light Green
    "#55FFFF",
    // 11: Light Cyan
    "#FF5555",
    // 12: Light Red
    "#FF55FF",
    // 13: Light Magenta
    "#FFFF55",
    // 14: Yellow
    "#FFFFFF"
    // 15: White
  ];
  var CHAR_WIDTH = 8;
  var DEFAULT_CHAR_HEIGHT = 16;
  var MAX_IMAGEDATA_DIM = 4096;
  var CanvasScreen = class extends Screen {
    constructor(canvas) {
      super();
      this.mode = null;
      this.palette = [...EGA_PALETTE];
      this.fgColor = 15;
      this.bgColor = 0;
      this.cursorRow = 1;
      this.cursorCol = 1;
      this.pendingWrap = false;
      // Deferred column wrap (QBasic behavior)
      this.paletteBuffer = null;
      this.viewTop = 1;
      this.viewBottom = 25;
      this.charHeight = DEFAULT_CHAR_HEIGHT;
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
    }
    setMode(screenMode) {
      this.mode = screenMode;
      if (screenMode.width > 0 && screenMode.height > 0) {
        this.canvas.width = screenMode.width;
        this.canvas.height = screenMode.height;
        this.charHeight = Math.floor(screenMode.height / screenMode.textRows);
      } else {
        this.charHeight = DEFAULT_CHAR_HEIGHT;
        this.canvas.width = screenMode.textColumns * CHAR_WIDTH;
        this.canvas.height = screenMode.textRows * this.charHeight;
      }
      this.viewTop = 1;
      this.viewBottom = screenMode.textRows;
      this.ctx.imageSmoothingEnabled = false;
      this.paletteBuffer = new Uint8Array(this.canvas.width * this.canvas.height);
      this.cls();
    }
    cls(mode) {
      const m = mode ?? 0;
      const bg = this.parseColor(this.bgColor);
      const ch = this.charHeight;
      this.pendingWrap = false;
      if (m === 2) {
        const top = (this.viewTop - 1) * ch;
        const height = (this.viewBottom - this.viewTop + 1) * ch;
        this.ctx.fillStyle = bg;
        this.ctx.fillRect(0, top, this.canvas.width, height);
        this.fillPaletteRect(0, top, this.canvas.width, height, this.bgColor);
        this.cursorRow = this.viewTop;
        this.cursorCol = 1;
      } else if (m === 1) {
        this.ctx.fillStyle = bg;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.paletteBuffer) this.paletteBuffer.fill(this.bgColor);
      } else {
        this.ctx.fillStyle = bg;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.paletteBuffer) this.paletteBuffer.fill(this.bgColor);
        this.cursorRow = 1;
        this.cursorCol = 1;
      }
    }
    locate(row, col) {
      const maxRows = this.mode?.textRows ?? 25;
      const maxCols = this.mode?.textColumns ?? 80;
      this.cursorRow = Math.max(1, Math.min(row, maxRows));
      this.cursorCol = Math.max(1, Math.min(col, maxCols));
      this.pendingWrap = false;
    }
    getCursorRow() {
      return this.cursorRow;
    }
    getCursorCol() {
      return this.cursorCol;
    }
    backspace() {
      if (this.cursorCol > 1) {
        this.cursorCol--;
      }
      const x = (this.cursorCol - 1) * CHAR_WIDTH;
      const y = (this.cursorRow - 1) * this.charHeight;
      this.ctx.fillStyle = this.parseColor(this.bgColor);
      this.ctx.fillRect(x, y, CHAR_WIDTH, this.charHeight);
    }
    fillPaletteRect(x, y, w, h, color) {
      if (!this.paletteBuffer) return;
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      for (let py = y; py < y + h; py++) {
        if (py < 0 || py >= ch) continue;
        for (let px = x; px < x + w; px++) {
          if (px < 0 || px >= cw) continue;
          this.paletteBuffer[py * cw + px] = color;
        }
      }
    }
    print(text) {
      const ch = this.charHeight;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === "\n") {
          this.pendingWrap = false;
          this.advanceRow();
          this.cursorCol = 1;
          continue;
        }
        if (this.pendingWrap) {
          this.pendingWrap = false;
          this.cursorCol = 1;
          this.advanceRow();
        }
        const x = (this.cursorCol - 1) * CHAR_WIDTH;
        const y = (this.cursorRow - 1) * ch;
        const code = c.charCodeAt(0);
        this.ctx.fillStyle = this.parseColor(this.bgColor);
        this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
        this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.bgColor);
        if (code === 219) {
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
          this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
        } else if (code === 220) {
          const top = y + Math.floor(ch / 2);
          const height = Math.ceil(ch / 2);
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.fillRect(x, top, CHAR_WIDTH, height);
          this.fillPaletteRect(x, top, CHAR_WIDTH, height, this.fgColor);
        } else if (code === 223) {
          const height = Math.floor(ch / 2);
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.fillRect(x, y, CHAR_WIDTH, height);
          this.fillPaletteRect(x, y, CHAR_WIDTH, height, this.fgColor);
        } else if (code === 176) {
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.globalAlpha = 0.25;
          this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
          this.ctx.globalAlpha = 1;
          this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
        } else if (code === 177) {
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.globalAlpha = 0.5;
          this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
          this.ctx.globalAlpha = 1;
          this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
        } else if (code === 178) {
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.globalAlpha = 0.75;
          this.ctx.fillRect(x, y, CHAR_WIDTH, ch);
          this.ctx.globalAlpha = 1;
          this.fillPaletteRect(x, y, CHAR_WIDTH, ch, this.fgColor);
        } else {
          this.ctx.fillStyle = this.parseColor(this.fgColor);
          this.ctx.font = `${ch}px monospace`;
          this.ctx.textBaseline = "top";
          this.ctx.fillText(c, x, y);
        }
        this.cursorCol++;
        const cols = this.mode?.textColumns ?? 80;
        if (this.cursorCol > cols) {
          this.pendingWrap = true;
        }
      }
    }
    advanceRow() {
      if (this.cursorRow >= this.viewBottom) {
        const ch = this.charHeight;
        const w = this.canvas.width;
        const srcY = this.viewTop * ch;
        const dstY = (this.viewTop - 1) * ch;
        const scrollHeight = (this.viewBottom - this.viewTop) * ch;
        if (scrollHeight > 0) {
          const imgData = this.safeGetImageData(0, srcY, w, scrollHeight);
          if (!imgData) return;
          this.ctx.fillStyle = this.parseColor(this.bgColor);
          this.ctx.fillRect(0, dstY, w, (this.viewBottom - this.viewTop + 1) * ch);
          this.ctx.putImageData(imgData, 0, dstY);
          if (this.paletteBuffer) {
            const dstIdx = dstY * w;
            const srcIdx = srcY * w;
            const len = scrollHeight * w;
            this.paletteBuffer.copyWithin(dstIdx, srcIdx, srcIdx + len);
            this.paletteBuffer.fill(this.bgColor, dstIdx + len, dstIdx + len + ch * w);
          }
        }
      } else {
        this.cursorRow++;
      }
    }
    color(foreground, background) {
      this.fgColor = foreground;
      if (background !== void 0) {
        this.bgColor = background;
      }
    }
    setPixel(x, y, color) {
      const w = this.canvas.width;
      if (x < 0 || x >= w || y < 0 || y >= this.canvas.height) return;
      this.ctx.fillStyle = this.parseColor(color);
      this.ctx.fillRect(x, y, 1, 1);
      if (this.paletteBuffer) this.paletteBuffer[y * w + x] = color;
    }
    line(x1, y1, x2, y2, color, style) {
      if (style === "BF") {
        const lx = Math.min(x1, x2);
        const ly = Math.min(y1, y2);
        const w = Math.abs(x2 - x1) + 1;
        const h = Math.abs(y2 - y1) + 1;
        this.ctx.fillStyle = this.parseColor(color);
        this.ctx.fillRect(lx, ly, w, h);
        this.fillPaletteRect(lx, ly, w, h, color);
      } else if (style === "B") {
        const lx = Math.round(Math.min(x1, x2));
        const ly = Math.round(Math.min(y1, y2));
        const rx = Math.round(Math.max(x1, x2));
        const by = Math.round(Math.max(y1, y2));
        this.drawLineBresenham(lx, ly, rx, ly, color);
        this.drawLineBresenham(lx, by, rx, by, color);
        this.drawLineBresenham(lx, ly, lx, by, color);
        this.drawLineBresenham(rx, ly, rx, by, color);
      } else {
        this.drawLineBresenham(x1, y1, x2, y2, color);
      }
    }
    drawLineBresenham(x1, y1, x2, y2, color) {
      x1 = Math.round(x1);
      y1 = Math.round(y1);
      x2 = Math.round(x2);
      y2 = Math.round(y2);
      const dx = Math.abs(x2 - x1);
      const dy = Math.abs(y2 - y1);
      const sx = x1 < x2 ? 1 : -1;
      const sy = y1 < y2 ? 1 : -1;
      let err2 = dx - dy;
      while (true) {
        this.setPixel(x1, y1, color);
        if (x1 === x2 && y1 === y2) break;
        const e2 = 2 * err2;
        if (e2 > -dy) {
          err2 -= dy;
          x1 += sx;
        }
        if (e2 < dx) {
          err2 += dx;
          y1 += sy;
        }
      }
    }
    circle(x, y, radius, color, start, end, aspect) {
      const asp = aspect !== void 0 ? Math.abs(aspect) : 1;
      const isFullCircle = start === void 0 && end === void 0;
      const drawRadiusStart = start !== void 0 && start < 0;
      const drawRadiusEnd = end !== void 0 && end < 0;
      const startAngle = start !== void 0 ? Math.abs(start) : 0;
      const endAngle = end !== void 0 ? Math.abs(end) : Math.PI * 2;
      if (isFullCircle && asp === 1) {
        this.drawCircleBresenham(Math.round(x), Math.round(y), Math.round(radius), color);
      } else {
        this.drawArc(x, y, radius, color, startAngle, endAngle, asp);
      }
      if (drawRadiusStart) {
        const yR = radius * asp;
        this.drawLineBresenham(
          Math.round(x),
          Math.round(y),
          Math.round(x + radius * Math.cos(startAngle)),
          Math.round(y - yR * Math.sin(startAngle)),
          color
        );
      }
      if (drawRadiusEnd) {
        const yR = radius * asp;
        this.drawLineBresenham(
          Math.round(x),
          Math.round(y),
          Math.round(x + radius * Math.cos(endAngle)),
          Math.round(y - yR * Math.sin(endAngle)),
          color
        );
      }
    }
    drawCircleBresenham(cx, cy, r, color) {
      if (r <= 0) {
        this.setPixel(cx, cy, color);
        return;
      }
      let px = r, py = 0;
      let d = 1 - r;
      this.setPixel(cx + r, cy, color);
      this.setPixel(cx - r, cy, color);
      this.setPixel(cx, cy + r, color);
      this.setPixel(cx, cy - r, color);
      while (px > py) {
        py++;
        if (d < 0) {
          d += 2 * py + 1;
        } else {
          px--;
          d += 2 * (py - px) + 1;
        }
        this.setPixel(cx + px, cy + py, color);
        this.setPixel(cx - px, cy + py, color);
        this.setPixel(cx + px, cy - py, color);
        this.setPixel(cx - px, cy - py, color);
        this.setPixel(cx + py, cy + px, color);
        this.setPixel(cx - py, cy + px, color);
        this.setPixel(cx + py, cy - px, color);
        this.setPixel(cx - py, cy - px, color);
      }
    }
    drawArc(cx, cy, r, color, startAngle, endAngle, asp) {
      const yR = r * asp;
      const maxR = Math.max(r, yR);
      if (maxR <= 0) {
        this.setPixel(Math.round(cx), Math.round(cy), color);
        return;
      }
      let effectiveEnd = endAngle;
      if (startAngle > endAngle) {
        effectiveEnd = endAngle + 2 * Math.PI;
      }
      const step = 0.5 / maxR;
      let prevPx = -1, prevPy = -1;
      for (let angle = startAngle; angle <= effectiveEnd + step * 0.5; angle += step) {
        const a = Math.min(angle, effectiveEnd);
        const npx = Math.round(cx + r * Math.cos(a));
        const npy = Math.round(cy - yR * Math.sin(a));
        if (npx !== prevPx || npy !== prevPy) {
          this.setPixel(npx, npy, color);
          prevPx = npx;
          prevPy = npy;
        }
      }
    }
    paint(x, y, color, borderColor) {
      if (!this.mode) return;
      x = Math.round(x);
      y = Math.round(y);
      const w = this.canvas.width;
      const h = this.canvas.height;
      if (x < 0 || x >= w || y < 0 || y >= h) return;
      const imgData = this.safeGetImageData(0, 0, w, h);
      if (!imgData) return;
      const data = imgData.data;
      const [fr, fg, fb] = this.colorToRGB(color);
      const border = borderColor !== void 0 ? borderColor : color;
      const [br, bg, bb] = this.colorToRGB(border);
      const startIdx = (y * w + x) * 4;
      const sr = data[startIdx];
      const sGreen = data[startIdx + 1];
      const sb = data[startIdx + 2];
      if (sr === fr && sGreen === fg && sb === fb) return;
      if (sr === br && sGreen === bg && sb === bb) return;
      const stack = [[x, y]];
      const visited = /* @__PURE__ */ new Set();
      while (stack.length > 0) {
        const [cx, cy] = stack.pop();
        if (cx < 0 || cx >= w || cy < 0 || cy >= h) continue;
        const key = cy * w + cx;
        if (visited.has(key)) continue;
        visited.add(key);
        const idx = key * 4;
        const pr = data[idx];
        const pGreen = data[idx + 1];
        const pb = data[idx + 2];
        if (pr === br && pGreen === bg && pb === bb) continue;
        if (pr === fr && pGreen === fg && pb === fb) continue;
        if (pr !== sr || pGreen !== sGreen || pb !== sb) continue;
        data[idx] = fr;
        data[idx + 1] = fg;
        data[idx + 2] = fb;
        data[idx + 3] = 255;
        if (this.paletteBuffer) this.paletteBuffer[key] = color;
        stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
      }
      this.ctx.putImageData(imgData, 0, 0);
    }
    point(x, y) {
      x = Math.round(x);
      y = Math.round(y);
      if (this.paletteBuffer && x >= 0 && x < this.canvas.width && y >= 0 && y < this.canvas.height) {
        return this.paletteBuffer[y * this.canvas.width + x];
      }
      const imgData = this.safeGetImageData(x, y, 1, 1);
      if (!imgData) return 0;
      return this.rgbToPaletteIndex(imgData.data[0], imgData.data[1], imgData.data[2]);
    }
    getSprite(x1, y1, x2, y2) {
      const lx = Math.round(Math.min(x1, x2));
      const ly = Math.round(Math.min(y1, y2));
      const w = Math.round(Math.abs(x2 - x1)) + 1;
      const h = Math.round(Math.abs(y2 - y1)) + 1;
      const canvasW = this.canvas.width;
      const result = [w, h];
      if (this.paletteBuffer) {
        for (let py = ly; py < ly + h; py++) {
          for (let px = lx; px < lx + w; px++) {
            if (px >= 0 && px < canvasW && py >= 0 && py < this.canvas.height) {
              result.push(this.paletteBuffer[py * canvasW + px]);
            } else {
              result.push(0);
            }
          }
        }
      } else {
        const imgData = this.safeGetImageData(lx, ly, w, h);
        if (!imgData) return [0, 0];
        for (let i = 0; i < imgData.data.length; i += 4) {
          result.push(this.rgbToPaletteIndex(imgData.data[i], imgData.data[i + 1], imgData.data[i + 2]));
        }
      }
      return result;
    }
    putSprite(x, y, data, action) {
      x = Math.round(x);
      y = Math.round(y);
      if (data.length < 2) return;
      const decoded = this.isInternalSpriteFormat(data) ? data : this.decodeQBSprite(data);
      const w = decoded[0];
      const h = decoded[1];
      if (w <= 0 || h <= 0 || w > 2e3 || h > 2e3) return;
      const canvasW = this.canvas.width;
      const canvasH = this.canvas.height;
      if (action === "XOR") {
        const existing = this.safeGetImageData(x, y, w, h);
        if (!existing) return;
        for (let py = 0; py < h; py++) {
          for (let px = 0; px < w; px++) {
            const srcColor = decoded[2 + py * w + px] ?? 0;
            const destIdx = (py * w + px) * 4;
            const cx = x + px, cy = y + py;
            const destColor = this.paletteBuffer && cx >= 0 && cx < canvasW && cy >= 0 && cy < canvasH ? this.paletteBuffer[cy * canvasW + cx] : this.rgbToPaletteIndex(existing.data[destIdx], existing.data[destIdx + 1], existing.data[destIdx + 2]);
            const xored = destColor ^ srcColor;
            const [r, g, b] = this.colorToRGB(xored);
            existing.data[destIdx] = r;
            existing.data[destIdx + 1] = g;
            existing.data[destIdx + 2] = b;
            existing.data[destIdx + 3] = 255;
            if (this.paletteBuffer && cx >= 0 && cx < canvasW && cy >= 0 && cy < canvasH) {
              this.paletteBuffer[cy * canvasW + cx] = xored;
            }
          }
        }
        this.ctx.putImageData(existing, x, y);
      } else {
        const imgData = this.safeCreateImageData(w, h);
        if (!imgData) return;
        for (let py = 0; py < h; py++) {
          for (let px = 0; px < w; px++) {
            const c = decoded[2 + py * w + px] ?? 0;
            const paletteIdx = action === "PRESET" ? ~c & 15 : c;
            const [r, g, b] = this.colorToRGB(paletteIdx);
            const idx = (py * w + px) * 4;
            imgData.data[idx] = r;
            imgData.data[idx + 1] = g;
            imgData.data[idx + 2] = b;
            imgData.data[idx + 3] = 255;
            const cx = x + px, cy = y + py;
            if (this.paletteBuffer && cx >= 0 && cx < canvasW && cy >= 0 && cy < canvasH) {
              this.paletteBuffer[cy * canvasW + cx] = paletteIdx;
            }
          }
        }
        this.ctx.putImageData(imgData, x, y);
      }
    }
    // Detect our internal sprite format: [width_pixels, height_pixels, ...palette_indices]
    // Internal format has exactly w*h+2 elements with small w,h values.
    isInternalSpriteFormat(data) {
      if (data.length < 2) return false;
      const w = data[0];
      const h = data[1];
      return w > 0 && h > 0 && w <= 2e3 && h <= 2e3 && Number.isInteger(w) && Number.isInteger(h) && w * h + 2 === data.length;
    }
    // Decode QBasic packed GET/PUT sprite format into [w, h, ...palette_indices].
    // QBasic format: array of LONGs where first LONG packs (width_bits | height<<16),
    // remaining LONGs contain packed pixel data (little-endian bytes).
    // For planar modes (EGA: SCREEN 7/9/12): 4 planes × 1 bit/pixel, row-interleaved.
    // For CGA (SCREEN 1): 2 bits/pixel, single plane.
    // For VGA (SCREEN 13): 8 bits/pixel, single plane.
    decodeQBSprite(data) {
      if (data.length < 1) return [0, 0];
      const header = data[0] >>> 0;
      const widthBits = header & 65535;
      const height = header >>> 16 & 65535;
      if (widthBits === 0 || height === 0 || height > 2e3) return [0, 0];
      const colors = this.mode?.colors ?? 16;
      let bppPerPlane;
      let planes;
      if (colors <= 2) {
        bppPerPlane = 1;
        planes = 1;
      } else if (colors <= 4) {
        bppPerPlane = 2;
        planes = 1;
      } else if (colors <= 16) {
        bppPerPlane = 1;
        planes = 4;
      } else {
        bppPerPlane = 8;
        planes = 1;
      }
      const widthPixels = Math.floor(widthBits / bppPerPlane);
      if (widthPixels <= 0 || widthPixels > 2e3) return [0, 0];
      const bytes = [];
      for (let i = 1; i < data.length; i++) {
        const u = data[i] >>> 0;
        bytes.push(u & 255);
        bytes.push(u >>> 8 & 255);
        bytes.push(u >>> 16 & 255);
        bytes.push(u >>> 24 & 255);
      }
      const bytesPerRow = Math.ceil(widthBits / 8);
      const result = [widthPixels, height];
      if (planes > 1) {
        for (let py = 0; py < height; py++) {
          for (let px = 0; px < widthPixels; px++) {
            let color = 0;
            for (let p = 0; p < planes; p++) {
              const byteIdx = py * bytesPerRow * planes + p * bytesPerRow + Math.floor(px / 8);
              const bitIdx = 7 - px % 8;
              const bit = (bytes[byteIdx] ?? 0) >>> bitIdx & 1;
              color |= bit << p;
            }
            result.push(color);
          }
        }
      } else if (bppPerPlane === 2) {
        for (let py = 0; py < height; py++) {
          for (let px = 0; px < widthPixels; px++) {
            const bitOffset = px * 2;
            const byteIdx = py * bytesPerRow + Math.floor(bitOffset / 8);
            const shift = 6 - bitOffset % 8;
            const color = (bytes[byteIdx] ?? 0) >>> shift & 3;
            result.push(color);
          }
        }
      } else if (bppPerPlane === 8) {
        for (let py = 0; py < height; py++) {
          for (let px = 0; px < widthPixels; px++) {
            result.push(bytes[py * bytesPerRow + px] ?? 0);
          }
        }
      } else {
        for (let py = 0; py < height; py++) {
          for (let px = 0; px < widthPixels; px++) {
            const byteIdx = py * bytesPerRow + Math.floor(px / 8);
            const bitIdx = 7 - px % 8;
            result.push((bytes[byteIdx] ?? 0) >>> bitIdx & 1);
          }
        }
      }
      return result;
    }
    parseColor(color) {
      const idx = Math.floor(color) % this.palette.length;
      return this.palette[idx < 0 ? idx + this.palette.length : idx] || "#FFFFFF";
    }
    colorToRGB(color) {
      const css = this.parseColor(color);
      const r = parseInt(css.slice(1, 3), 16);
      const g = parseInt(css.slice(3, 5), 16);
      const b = parseInt(css.slice(5, 7), 16);
      return [r, g, b];
    }
    rgbToPaletteIndex(r, g, b) {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < this.palette.length; i++) {
        const [pr, pg, pb] = this.colorToRGBFromCSS(this.palette[i]);
        const dist = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    }
    colorToRGBFromCSS(css) {
      return [
        parseInt(css.slice(1, 3), 16),
        parseInt(css.slice(3, 5), 16),
        parseInt(css.slice(5, 7), 16)
      ];
    }
    viewPrint(top, bottom) {
      if (top !== void 0 && bottom !== void 0) {
        this.viewTop = top;
        this.viewBottom = bottom;
      } else {
        this.viewTop = 1;
        this.viewBottom = this.mode?.textRows ?? 25;
      }
      this.cursorRow = this.viewTop;
      this.cursorCol = 1;
    }
    setTextSize(cols, rows) {
      if (!this.mode) return;
      const newRows = rows ?? this.mode.textRows;
      const newCols = cols ?? this.mode.textColumns;
      const baseHeight = this.mode.textRows * DEFAULT_CHAR_HEIGHT;
      this.charHeight = Math.floor(baseHeight / newRows);
      this.mode = { ...this.mode, textColumns: newCols, textRows: newRows };
      this.canvas.width = newCols * CHAR_WIDTH;
      this.canvas.height = newRows * this.charHeight;
      this.ctx.imageSmoothingEnabled = false;
      this.paletteBuffer = new Uint8Array(this.canvas.width * this.canvas.height);
      this.viewBottom = newRows;
      this.cls();
    }
    setPalette(attr, colorValue) {
      if (attr >= 0 && attr < this.palette.length) {
        const r = (colorValue & 32 ? 170 : 0) + (colorValue & 4 ? 85 : 0);
        const g = (colorValue & 16 ? 170 : 0) + (colorValue & 2 ? 85 : 0);
        const b = (colorValue & 8 ? 170 : 0) + (colorValue & 1 ? 85 : 0);
        this.palette[attr] = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
      }
    }
    /** Safely create an ImageData, returning null on OOM or invalid dimensions. */
    safeCreateImageData(w, h) {
      w = Math.round(w);
      h = Math.round(h);
      if (w <= 0 || h <= 0 || w > MAX_IMAGEDATA_DIM || h > MAX_IMAGEDATA_DIM) return null;
      try {
        return this.ctx.createImageData(w, h);
      } catch {
        return null;
      }
    }
    /** Safely get ImageData from canvas, returning null on OOM or invalid dimensions. */
    safeGetImageData(x, y, w, h) {
      x = Math.round(x);
      y = Math.round(y);
      w = Math.round(w);
      h = Math.round(h);
      if (w <= 0 || h <= 0 || w > MAX_IMAGEDATA_DIM || h > MAX_IMAGEDATA_DIM) return null;
      try {
        return this.ctx.getImageData(x, y, w, h);
      } catch {
        return null;
      }
    }
  };

  // src/Audio.ts
  var Audio = class {
  };

  // src/runtime/MMLParser.ts
  var NOTE_OFFSETS = {
    "C": 0,
    "D": 2,
    "E": 4,
    "F": 5,
    "G": 7,
    "A": 9,
    "B": 11
  };
  var TICKS_PER_SECOND = 18.2;
  function ticksToMs(ticks) {
    return ticks / TICKS_PER_SECOND * 1e3;
  }
  function noteFrequency(octave, semitone) {
    const midi = (octave + 1) * 12 + semitone;
    const a4Midi = 69;
    return 440 * Math.pow(2, (midi - a4Midi) / 12);
  }
  function noteDurationMs(noteLength, dotted, tempo) {
    let ms = 4 * 6e4 / (tempo * noteLength);
    if (dotted) ms *= 1.5;
    return ms;
  }
  function parseMML(mml) {
    const notes = [];
    let octave = 4;
    let defaultLength = 4;
    let tempo = 120;
    let articulation = 7 / 8;
    let i = 0;
    const s = mml.toUpperCase();
    while (i < s.length) {
      const ch = s[i];
      if (ch === " " || ch === "	") {
        i++;
        continue;
      }
      if (ch === "O") {
        i++;
        const num = readNumber();
        if (num !== null) octave = Math.max(0, Math.min(6, num));
        continue;
      }
      if (ch === ">") {
        octave = Math.min(6, octave + 1);
        i++;
        continue;
      }
      if (ch === "<") {
        octave = Math.max(0, octave - 1);
        i++;
        continue;
      }
      if (ch === "L") {
        i++;
        const num = readNumber();
        if (num !== null && num > 0) defaultLength = num;
        continue;
      }
      if (ch === "T") {
        i++;
        const num = readNumber();
        if (num !== null && num > 0) tempo = num;
        continue;
      }
      if (ch === "M") {
        i++;
        if (i < s.length) {
          const mode = s[i];
          if (mode === "N") articulation = 7 / 8;
          else if (mode === "L") articulation = 1;
          else if (mode === "S") articulation = 3 / 4;
          i++;
        }
        continue;
      }
      if (ch === "N") {
        i++;
        const num = readNumber();
        if (num !== null) {
          if (num === 0) {
            notes.push({ frequency: 0, duration: noteDurationMs(defaultLength, false, tempo) });
          } else {
            const midi = num + 23;
            const freq = 440 * Math.pow(2, (midi - 69) / 12);
            const dur = noteDurationMs(defaultLength, false, tempo);
            notes.push({ frequency: freq, duration: dur * articulation });
          }
        }
        continue;
      }
      if (ch === "P" || ch === "R") {
        i++;
        const len = readNumber() ?? defaultLength;
        const dotted = checkDot();
        notes.push({ frequency: 0, duration: noteDurationMs(len, dotted, tempo) });
        continue;
      }
      if (NOTE_OFFSETS[ch] !== void 0) {
        let semitone = NOTE_OFFSETS[ch];
        i++;
        if (i < s.length && (s[i] === "#" || s[i] === "+")) {
          semitone++;
          i++;
        } else if (i < s.length && s[i] === "-") {
          semitone--;
          i++;
        }
        const len = readNumber() ?? defaultLength;
        const dotted = checkDot();
        const freq = noteFrequency(octave, semitone);
        const dur = noteDurationMs(len, dotted, tempo);
        notes.push({ frequency: freq, duration: dur * articulation });
        continue;
      }
      i++;
    }
    return notes;
    function readNumber() {
      let numStr = "";
      while (i < s.length && s[i] >= "0" && s[i] <= "9") {
        numStr += s[i];
        i++;
      }
      return numStr.length > 0 ? parseInt(numStr, 10) : null;
    }
    function checkDot() {
      if (i < s.length && s[i] === ".") {
        i++;
        return true;
      }
      return false;
    }
  }

  // src/browser/WebAudio.ts
  var WebAudio = class extends Audio {
    constructor() {
      super();
      this.context = new AudioContext();
    }
    play(frequency, duration) {
      if (frequency <= 0) return;
      const osc = this.context.createOscillator();
      osc.type = "square";
      osc.frequency.value = frequency;
      osc.connect(this.context.destination);
      osc.start();
      osc.stop(this.context.currentTime + ticksToMs(duration) / 1e3);
    }
    beep() {
      this.play(800, 2);
    }
    playMML(musicString) {
      const notes = parseMML(musicString);
      let time = this.context.currentTime;
      for (const note of notes) {
        if (note.frequency > 0) {
          const osc = this.context.createOscillator();
          osc.type = "square";
          osc.frequency.value = note.frequency;
          osc.connect(this.context.destination);
          osc.start(time);
          osc.stop(time + note.duration / 1e3);
        }
        time += note.duration / 1e3;
      }
    }
  };

  // node_modules/pako/dist/pako.esm.mjs
  var Z_FIXED$1 = 4;
  var Z_BINARY = 0;
  var Z_TEXT = 1;
  var Z_UNKNOWN$1 = 2;
  function zero$1(buf) {
    let len = buf.length;
    while (--len >= 0) {
      buf[len] = 0;
    }
  }
  var STORED_BLOCK = 0;
  var STATIC_TREES = 1;
  var DYN_TREES = 2;
  var MIN_MATCH$1 = 3;
  var MAX_MATCH$1 = 258;
  var LENGTH_CODES$1 = 29;
  var LITERALS$1 = 256;
  var L_CODES$1 = LITERALS$1 + 1 + LENGTH_CODES$1;
  var D_CODES$1 = 30;
  var BL_CODES$1 = 19;
  var HEAP_SIZE$1 = 2 * L_CODES$1 + 1;
  var MAX_BITS$1 = 15;
  var Buf_size = 16;
  var MAX_BL_BITS = 7;
  var END_BLOCK = 256;
  var REP_3_6 = 16;
  var REPZ_3_10 = 17;
  var REPZ_11_138 = 18;
  var extra_lbits = (
    /* extra bits for each length code */
    new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0])
  );
  var extra_dbits = (
    /* extra bits for each distance code */
    new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13])
  );
  var extra_blbits = (
    /* extra bits for each bit length code */
    new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7])
  );
  var bl_order = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var DIST_CODE_LEN = 512;
  var static_ltree = new Array((L_CODES$1 + 2) * 2);
  zero$1(static_ltree);
  var static_dtree = new Array(D_CODES$1 * 2);
  zero$1(static_dtree);
  var _dist_code = new Array(DIST_CODE_LEN);
  zero$1(_dist_code);
  var _length_code = new Array(MAX_MATCH$1 - MIN_MATCH$1 + 1);
  zero$1(_length_code);
  var base_length = new Array(LENGTH_CODES$1);
  zero$1(base_length);
  var base_dist = new Array(D_CODES$1);
  zero$1(base_dist);
  function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
    this.static_tree = static_tree;
    this.extra_bits = extra_bits;
    this.extra_base = extra_base;
    this.elems = elems;
    this.max_length = max_length;
    this.has_stree = static_tree && static_tree.length;
  }
  var static_l_desc;
  var static_d_desc;
  var static_bl_desc;
  function TreeDesc(dyn_tree, stat_desc) {
    this.dyn_tree = dyn_tree;
    this.max_code = 0;
    this.stat_desc = stat_desc;
  }
  var d_code = (dist) => {
    return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
  };
  var put_short = (s, w) => {
    s.pending_buf[s.pending++] = w & 255;
    s.pending_buf[s.pending++] = w >>> 8 & 255;
  };
  var send_bits = (s, value, length) => {
    if (s.bi_valid > Buf_size - length) {
      s.bi_buf |= value << s.bi_valid & 65535;
      put_short(s, s.bi_buf);
      s.bi_buf = value >> Buf_size - s.bi_valid;
      s.bi_valid += length - Buf_size;
    } else {
      s.bi_buf |= value << s.bi_valid & 65535;
      s.bi_valid += length;
    }
  };
  var send_code = (s, c, tree) => {
    send_bits(
      s,
      tree[c * 2],
      tree[c * 2 + 1]
      /*.Len*/
    );
  };
  var bi_reverse = (code, len) => {
    let res = 0;
    do {
      res |= code & 1;
      code >>>= 1;
      res <<= 1;
    } while (--len > 0);
    return res >>> 1;
  };
  var bi_flush = (s) => {
    if (s.bi_valid === 16) {
      put_short(s, s.bi_buf);
      s.bi_buf = 0;
      s.bi_valid = 0;
    } else if (s.bi_valid >= 8) {
      s.pending_buf[s.pending++] = s.bi_buf & 255;
      s.bi_buf >>= 8;
      s.bi_valid -= 8;
    }
  };
  var gen_bitlen = (s, desc) => {
    const tree = desc.dyn_tree;
    const max_code = desc.max_code;
    const stree = desc.stat_desc.static_tree;
    const has_stree = desc.stat_desc.has_stree;
    const extra = desc.stat_desc.extra_bits;
    const base = desc.stat_desc.extra_base;
    const max_length = desc.stat_desc.max_length;
    let h;
    let n, m;
    let bits;
    let xbits;
    let f;
    let overflow = 0;
    for (bits = 0; bits <= MAX_BITS$1; bits++) {
      s.bl_count[bits] = 0;
    }
    tree[s.heap[s.heap_max] * 2 + 1] = 0;
    for (h = s.heap_max + 1; h < HEAP_SIZE$1; h++) {
      n = s.heap[h];
      bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
      if (bits > max_length) {
        bits = max_length;
        overflow++;
      }
      tree[n * 2 + 1] = bits;
      if (n > max_code) {
        continue;
      }
      s.bl_count[bits]++;
      xbits = 0;
      if (n >= base) {
        xbits = extra[n - base];
      }
      f = tree[n * 2];
      s.opt_len += f * (bits + xbits);
      if (has_stree) {
        s.static_len += f * (stree[n * 2 + 1] + xbits);
      }
    }
    if (overflow === 0) {
      return;
    }
    do {
      bits = max_length - 1;
      while (s.bl_count[bits] === 0) {
        bits--;
      }
      s.bl_count[bits]--;
      s.bl_count[bits + 1] += 2;
      s.bl_count[max_length]--;
      overflow -= 2;
    } while (overflow > 0);
    for (bits = max_length; bits !== 0; bits--) {
      n = s.bl_count[bits];
      while (n !== 0) {
        m = s.heap[--h];
        if (m > max_code) {
          continue;
        }
        if (tree[m * 2 + 1] !== bits) {
          s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
          tree[m * 2 + 1] = bits;
        }
        n--;
      }
    }
  };
  var gen_codes = (tree, max_code, bl_count) => {
    const next_code = new Array(MAX_BITS$1 + 1);
    let code = 0;
    let bits;
    let n;
    for (bits = 1; bits <= MAX_BITS$1; bits++) {
      code = code + bl_count[bits - 1] << 1;
      next_code[bits] = code;
    }
    for (n = 0; n <= max_code; n++) {
      let len = tree[n * 2 + 1];
      if (len === 0) {
        continue;
      }
      tree[n * 2] = bi_reverse(next_code[len]++, len);
    }
  };
  var tr_static_init = () => {
    let n;
    let bits;
    let length;
    let code;
    let dist;
    const bl_count = new Array(MAX_BITS$1 + 1);
    length = 0;
    for (code = 0; code < LENGTH_CODES$1 - 1; code++) {
      base_length[code] = length;
      for (n = 0; n < 1 << extra_lbits[code]; n++) {
        _length_code[length++] = code;
      }
    }
    _length_code[length - 1] = code;
    dist = 0;
    for (code = 0; code < 16; code++) {
      base_dist[code] = dist;
      for (n = 0; n < 1 << extra_dbits[code]; n++) {
        _dist_code[dist++] = code;
      }
    }
    dist >>= 7;
    for (; code < D_CODES$1; code++) {
      base_dist[code] = dist << 7;
      for (n = 0; n < 1 << extra_dbits[code] - 7; n++) {
        _dist_code[256 + dist++] = code;
      }
    }
    for (bits = 0; bits <= MAX_BITS$1; bits++) {
      bl_count[bits] = 0;
    }
    n = 0;
    while (n <= 143) {
      static_ltree[n * 2 + 1] = 8;
      n++;
      bl_count[8]++;
    }
    while (n <= 255) {
      static_ltree[n * 2 + 1] = 9;
      n++;
      bl_count[9]++;
    }
    while (n <= 279) {
      static_ltree[n * 2 + 1] = 7;
      n++;
      bl_count[7]++;
    }
    while (n <= 287) {
      static_ltree[n * 2 + 1] = 8;
      n++;
      bl_count[8]++;
    }
    gen_codes(static_ltree, L_CODES$1 + 1, bl_count);
    for (n = 0; n < D_CODES$1; n++) {
      static_dtree[n * 2 + 1] = 5;
      static_dtree[n * 2] = bi_reverse(n, 5);
    }
    static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS$1 + 1, L_CODES$1, MAX_BITS$1);
    static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES$1, MAX_BITS$1);
    static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES$1, MAX_BL_BITS);
  };
  var init_block = (s) => {
    let n;
    for (n = 0; n < L_CODES$1; n++) {
      s.dyn_ltree[n * 2] = 0;
    }
    for (n = 0; n < D_CODES$1; n++) {
      s.dyn_dtree[n * 2] = 0;
    }
    for (n = 0; n < BL_CODES$1; n++) {
      s.bl_tree[n * 2] = 0;
    }
    s.dyn_ltree[END_BLOCK * 2] = 1;
    s.opt_len = s.static_len = 0;
    s.sym_next = s.matches = 0;
  };
  var bi_windup = (s) => {
    if (s.bi_valid > 8) {
      put_short(s, s.bi_buf);
    } else if (s.bi_valid > 0) {
      s.pending_buf[s.pending++] = s.bi_buf;
    }
    s.bi_buf = 0;
    s.bi_valid = 0;
  };
  var smaller = (tree, n, m, depth) => {
    const _n2 = n * 2;
    const _m2 = m * 2;
    return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
  };
  var pqdownheap = (s, tree, k) => {
    const v = s.heap[k];
    let j = k << 1;
    while (j <= s.heap_len) {
      if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
        j++;
      }
      if (smaller(tree, v, s.heap[j], s.depth)) {
        break;
      }
      s.heap[k] = s.heap[j];
      k = j;
      j <<= 1;
    }
    s.heap[k] = v;
  };
  var compress_block = (s, ltree, dtree) => {
    let dist;
    let lc;
    let sx = 0;
    let code;
    let extra;
    if (s.sym_next !== 0) {
      do {
        dist = s.pending_buf[s.sym_buf + sx++] & 255;
        dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8;
        lc = s.pending_buf[s.sym_buf + sx++];
        if (dist === 0) {
          send_code(s, lc, ltree);
        } else {
          code = _length_code[lc];
          send_code(s, code + LITERALS$1 + 1, ltree);
          extra = extra_lbits[code];
          if (extra !== 0) {
            lc -= base_length[code];
            send_bits(s, lc, extra);
          }
          dist--;
          code = d_code(dist);
          send_code(s, code, dtree);
          extra = extra_dbits[code];
          if (extra !== 0) {
            dist -= base_dist[code];
            send_bits(s, dist, extra);
          }
        }
      } while (sx < s.sym_next);
    }
    send_code(s, END_BLOCK, ltree);
  };
  var build_tree = (s, desc) => {
    const tree = desc.dyn_tree;
    const stree = desc.stat_desc.static_tree;
    const has_stree = desc.stat_desc.has_stree;
    const elems = desc.stat_desc.elems;
    let n, m;
    let max_code = -1;
    let node;
    s.heap_len = 0;
    s.heap_max = HEAP_SIZE$1;
    for (n = 0; n < elems; n++) {
      if (tree[n * 2] !== 0) {
        s.heap[++s.heap_len] = max_code = n;
        s.depth[n] = 0;
      } else {
        tree[n * 2 + 1] = 0;
      }
    }
    while (s.heap_len < 2) {
      node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
      tree[node * 2] = 1;
      s.depth[node] = 0;
      s.opt_len--;
      if (has_stree) {
        s.static_len -= stree[node * 2 + 1];
      }
    }
    desc.max_code = max_code;
    for (n = s.heap_len >> 1; n >= 1; n--) {
      pqdownheap(s, tree, n);
    }
    node = elems;
    do {
      n = s.heap[
        1
        /*SMALLEST*/
      ];
      s.heap[
        1
        /*SMALLEST*/
      ] = s.heap[s.heap_len--];
      pqdownheap(
        s,
        tree,
        1
        /*SMALLEST*/
      );
      m = s.heap[
        1
        /*SMALLEST*/
      ];
      s.heap[--s.heap_max] = n;
      s.heap[--s.heap_max] = m;
      tree[node * 2] = tree[n * 2] + tree[m * 2];
      s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
      tree[n * 2 + 1] = tree[m * 2 + 1] = node;
      s.heap[
        1
        /*SMALLEST*/
      ] = node++;
      pqdownheap(
        s,
        tree,
        1
        /*SMALLEST*/
      );
    } while (s.heap_len >= 2);
    s.heap[--s.heap_max] = s.heap[
      1
      /*SMALLEST*/
    ];
    gen_bitlen(s, desc);
    gen_codes(tree, max_code, s.bl_count);
  };
  var scan_tree = (s, tree, max_code) => {
    let n;
    let prevlen = -1;
    let curlen;
    let nextlen = tree[0 * 2 + 1];
    let count = 0;
    let max_count = 7;
    let min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    tree[(max_code + 1) * 2 + 1] = 65535;
    for (n = 0; n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) {
        continue;
      } else if (count < min_count) {
        s.bl_tree[curlen * 2] += count;
      } else if (curlen !== 0) {
        if (curlen !== prevlen) {
          s.bl_tree[curlen * 2]++;
        }
        s.bl_tree[REP_3_6 * 2]++;
      } else if (count <= 10) {
        s.bl_tree[REPZ_3_10 * 2]++;
      } else {
        s.bl_tree[REPZ_11_138 * 2]++;
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  };
  var send_tree = (s, tree, max_code) => {
    let n;
    let prevlen = -1;
    let curlen;
    let nextlen = tree[0 * 2 + 1];
    let count = 0;
    let max_count = 7;
    let min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    for (n = 0; n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) {
        continue;
      } else if (count < min_count) {
        do {
          send_code(s, curlen, s.bl_tree);
        } while (--count !== 0);
      } else if (curlen !== 0) {
        if (curlen !== prevlen) {
          send_code(s, curlen, s.bl_tree);
          count--;
        }
        send_code(s, REP_3_6, s.bl_tree);
        send_bits(s, count - 3, 2);
      } else if (count <= 10) {
        send_code(s, REPZ_3_10, s.bl_tree);
        send_bits(s, count - 3, 3);
      } else {
        send_code(s, REPZ_11_138, s.bl_tree);
        send_bits(s, count - 11, 7);
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  };
  var build_bl_tree = (s) => {
    let max_blindex;
    scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
    scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
    build_tree(s, s.bl_desc);
    for (max_blindex = BL_CODES$1 - 1; max_blindex >= 3; max_blindex--) {
      if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) {
        break;
      }
    }
    s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
    return max_blindex;
  };
  var send_all_trees = (s, lcodes, dcodes, blcodes) => {
    let rank2;
    send_bits(s, lcodes - 257, 5);
    send_bits(s, dcodes - 1, 5);
    send_bits(s, blcodes - 4, 4);
    for (rank2 = 0; rank2 < blcodes; rank2++) {
      send_bits(s, s.bl_tree[bl_order[rank2] * 2 + 1], 3);
    }
    send_tree(s, s.dyn_ltree, lcodes - 1);
    send_tree(s, s.dyn_dtree, dcodes - 1);
  };
  var detect_data_type = (s) => {
    let block_mask = 4093624447;
    let n;
    for (n = 0; n <= 31; n++, block_mask >>>= 1) {
      if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0) {
        return Z_BINARY;
      }
    }
    if (s.dyn_ltree[9 * 2] !== 0 || s.dyn_ltree[10 * 2] !== 0 || s.dyn_ltree[13 * 2] !== 0) {
      return Z_TEXT;
    }
    for (n = 32; n < LITERALS$1; n++) {
      if (s.dyn_ltree[n * 2] !== 0) {
        return Z_TEXT;
      }
    }
    return Z_BINARY;
  };
  var static_init_done = false;
  var _tr_init$1 = (s) => {
    if (!static_init_done) {
      tr_static_init();
      static_init_done = true;
    }
    s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
    s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
    s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
    s.bi_buf = 0;
    s.bi_valid = 0;
    init_block(s);
  };
  var _tr_stored_block$1 = (s, buf, stored_len, last) => {
    send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
    bi_windup(s);
    put_short(s, stored_len);
    put_short(s, ~stored_len);
    if (stored_len) {
      s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending);
    }
    s.pending += stored_len;
  };
  var _tr_align$1 = (s) => {
    send_bits(s, STATIC_TREES << 1, 3);
    send_code(s, END_BLOCK, static_ltree);
    bi_flush(s);
  };
  var _tr_flush_block$1 = (s, buf, stored_len, last) => {
    let opt_lenb, static_lenb;
    let max_blindex = 0;
    if (s.level > 0) {
      if (s.strm.data_type === Z_UNKNOWN$1) {
        s.strm.data_type = detect_data_type(s);
      }
      build_tree(s, s.l_desc);
      build_tree(s, s.d_desc);
      max_blindex = build_bl_tree(s);
      opt_lenb = s.opt_len + 3 + 7 >>> 3;
      static_lenb = s.static_len + 3 + 7 >>> 3;
      if (static_lenb <= opt_lenb) {
        opt_lenb = static_lenb;
      }
    } else {
      opt_lenb = static_lenb = stored_len + 5;
    }
    if (stored_len + 4 <= opt_lenb && buf !== -1) {
      _tr_stored_block$1(s, buf, stored_len, last);
    } else if (s.strategy === Z_FIXED$1 || static_lenb === opt_lenb) {
      send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
      compress_block(s, static_ltree, static_dtree);
    } else {
      send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
      send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
      compress_block(s, s.dyn_ltree, s.dyn_dtree);
    }
    init_block(s);
    if (last) {
      bi_windup(s);
    }
  };
  var _tr_tally$1 = (s, dist, lc) => {
    s.pending_buf[s.sym_buf + s.sym_next++] = dist;
    s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8;
    s.pending_buf[s.sym_buf + s.sym_next++] = lc;
    if (dist === 0) {
      s.dyn_ltree[lc * 2]++;
    } else {
      s.matches++;
      dist--;
      s.dyn_ltree[(_length_code[lc] + LITERALS$1 + 1) * 2]++;
      s.dyn_dtree[d_code(dist) * 2]++;
    }
    return s.sym_next === s.sym_end;
  };
  var _tr_init_1 = _tr_init$1;
  var _tr_stored_block_1 = _tr_stored_block$1;
  var _tr_flush_block_1 = _tr_flush_block$1;
  var _tr_tally_1 = _tr_tally$1;
  var _tr_align_1 = _tr_align$1;
  var trees = {
    _tr_init: _tr_init_1,
    _tr_stored_block: _tr_stored_block_1,
    _tr_flush_block: _tr_flush_block_1,
    _tr_tally: _tr_tally_1,
    _tr_align: _tr_align_1
  };
  var adler32 = (adler, buf, len, pos) => {
    let s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
    while (len !== 0) {
      n = len > 2e3 ? 2e3 : len;
      len -= n;
      do {
        s1 = s1 + buf[pos++] | 0;
        s2 = s2 + s1 | 0;
      } while (--n);
      s1 %= 65521;
      s2 %= 65521;
    }
    return s1 | s2 << 16 | 0;
  };
  var adler32_1 = adler32;
  var makeTable = () => {
    let c, table = [];
    for (var n = 0; n < 256; n++) {
      c = n;
      for (var k = 0; k < 8; k++) {
        c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      }
      table[n] = c;
    }
    return table;
  };
  var crcTable = new Uint32Array(makeTable());
  var crc32 = (crc, buf, len, pos) => {
    const t = crcTable;
    const end = pos + len;
    crc ^= -1;
    for (let i = pos; i < end; i++) {
      crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
    }
    return crc ^ -1;
  };
  var crc32_1 = crc32;
  var messages = {
    2: "need dictionary",
    /* Z_NEED_DICT       2  */
    1: "stream end",
    /* Z_STREAM_END      1  */
    0: "",
    /* Z_OK              0  */
    "-1": "file error",
    /* Z_ERRNO         (-1) */
    "-2": "stream error",
    /* Z_STREAM_ERROR  (-2) */
    "-3": "data error",
    /* Z_DATA_ERROR    (-3) */
    "-4": "insufficient memory",
    /* Z_MEM_ERROR     (-4) */
    "-5": "buffer error",
    /* Z_BUF_ERROR     (-5) */
    "-6": "incompatible version"
    /* Z_VERSION_ERROR (-6) */
  };
  var constants$2 = {
    /* Allowed flush values; see deflate() and inflate() below for details */
    Z_NO_FLUSH: 0,
    Z_PARTIAL_FLUSH: 1,
    Z_SYNC_FLUSH: 2,
    Z_FULL_FLUSH: 3,
    Z_FINISH: 4,
    Z_BLOCK: 5,
    Z_TREES: 6,
    /* Return codes for the compression/decompression functions. Negative values
    * are errors, positive values are used for special but normal events.
    */
    Z_OK: 0,
    Z_STREAM_END: 1,
    Z_NEED_DICT: 2,
    Z_ERRNO: -1,
    Z_STREAM_ERROR: -2,
    Z_DATA_ERROR: -3,
    Z_MEM_ERROR: -4,
    Z_BUF_ERROR: -5,
    //Z_VERSION_ERROR: -6,
    /* compression levels */
    Z_NO_COMPRESSION: 0,
    Z_BEST_SPEED: 1,
    Z_BEST_COMPRESSION: 9,
    Z_DEFAULT_COMPRESSION: -1,
    Z_FILTERED: 1,
    Z_HUFFMAN_ONLY: 2,
    Z_RLE: 3,
    Z_FIXED: 4,
    Z_DEFAULT_STRATEGY: 0,
    /* Possible values of the data_type field (though see inflate()) */
    Z_BINARY: 0,
    Z_TEXT: 1,
    //Z_ASCII:                1, // = Z_TEXT (deprecated)
    Z_UNKNOWN: 2,
    /* The deflate compression method */
    Z_DEFLATED: 8
    //Z_NULL:                 null // Use -1 or null inline, depending on var type
  };
  var { _tr_init, _tr_stored_block, _tr_flush_block, _tr_tally, _tr_align } = trees;
  var {
    Z_NO_FLUSH: Z_NO_FLUSH$2,
    Z_PARTIAL_FLUSH,
    Z_FULL_FLUSH: Z_FULL_FLUSH$1,
    Z_FINISH: Z_FINISH$3,
    Z_BLOCK: Z_BLOCK$1,
    Z_OK: Z_OK$3,
    Z_STREAM_END: Z_STREAM_END$3,
    Z_STREAM_ERROR: Z_STREAM_ERROR$2,
    Z_DATA_ERROR: Z_DATA_ERROR$2,
    Z_BUF_ERROR: Z_BUF_ERROR$1,
    Z_DEFAULT_COMPRESSION: Z_DEFAULT_COMPRESSION$1,
    Z_FILTERED,
    Z_HUFFMAN_ONLY,
    Z_RLE,
    Z_FIXED,
    Z_DEFAULT_STRATEGY: Z_DEFAULT_STRATEGY$1,
    Z_UNKNOWN,
    Z_DEFLATED: Z_DEFLATED$2
  } = constants$2;
  var MAX_MEM_LEVEL = 9;
  var MAX_WBITS$1 = 15;
  var DEF_MEM_LEVEL = 8;
  var LENGTH_CODES = 29;
  var LITERALS = 256;
  var L_CODES = LITERALS + 1 + LENGTH_CODES;
  var D_CODES = 30;
  var BL_CODES = 19;
  var HEAP_SIZE = 2 * L_CODES + 1;
  var MAX_BITS = 15;
  var MIN_MATCH = 3;
  var MAX_MATCH = 258;
  var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
  var PRESET_DICT = 32;
  var INIT_STATE = 42;
  var GZIP_STATE = 57;
  var EXTRA_STATE = 69;
  var NAME_STATE = 73;
  var COMMENT_STATE = 91;
  var HCRC_STATE = 103;
  var BUSY_STATE = 113;
  var FINISH_STATE = 666;
  var BS_NEED_MORE = 1;
  var BS_BLOCK_DONE = 2;
  var BS_FINISH_STARTED = 3;
  var BS_FINISH_DONE = 4;
  var OS_CODE = 3;
  var err = (strm, errorCode) => {
    strm.msg = messages[errorCode];
    return errorCode;
  };
  var rank = (f) => {
    return f * 2 - (f > 4 ? 9 : 0);
  };
  var zero = (buf) => {
    let len = buf.length;
    while (--len >= 0) {
      buf[len] = 0;
    }
  };
  var slide_hash = (s) => {
    let n, m;
    let p;
    let wsize = s.w_size;
    n = s.hash_size;
    p = n;
    do {
      m = s.head[--p];
      s.head[p] = m >= wsize ? m - wsize : 0;
    } while (--n);
    n = wsize;
    p = n;
    do {
      m = s.prev[--p];
      s.prev[p] = m >= wsize ? m - wsize : 0;
    } while (--n);
  };
  var HASH_ZLIB = (s, prev, data) => (prev << s.hash_shift ^ data) & s.hash_mask;
  var HASH = HASH_ZLIB;
  var flush_pending = (strm) => {
    const s = strm.state;
    let len = s.pending;
    if (len > strm.avail_out) {
      len = strm.avail_out;
    }
    if (len === 0) {
      return;
    }
    strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out);
    strm.next_out += len;
    s.pending_out += len;
    strm.total_out += len;
    strm.avail_out -= len;
    s.pending -= len;
    if (s.pending === 0) {
      s.pending_out = 0;
    }
  };
  var flush_block_only = (s, last) => {
    _tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
    s.block_start = s.strstart;
    flush_pending(s.strm);
  };
  var put_byte = (s, b) => {
    s.pending_buf[s.pending++] = b;
  };
  var putShortMSB = (s, b) => {
    s.pending_buf[s.pending++] = b >>> 8 & 255;
    s.pending_buf[s.pending++] = b & 255;
  };
  var read_buf = (strm, buf, start, size) => {
    let len = strm.avail_in;
    if (len > size) {
      len = size;
    }
    if (len === 0) {
      return 0;
    }
    strm.avail_in -= len;
    buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start);
    if (strm.state.wrap === 1) {
      strm.adler = adler32_1(strm.adler, buf, len, start);
    } else if (strm.state.wrap === 2) {
      strm.adler = crc32_1(strm.adler, buf, len, start);
    }
    strm.next_in += len;
    strm.total_in += len;
    return len;
  };
  var longest_match = (s, cur_match) => {
    let chain_length = s.max_chain_length;
    let scan = s.strstart;
    let match;
    let len;
    let best_len = s.prev_length;
    let nice_match = s.nice_match;
    const limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
    const _win = s.window;
    const wmask = s.w_mask;
    const prev = s.prev;
    const strend = s.strstart + MAX_MATCH;
    let scan_end1 = _win[scan + best_len - 1];
    let scan_end = _win[scan + best_len];
    if (s.prev_length >= s.good_match) {
      chain_length >>= 2;
    }
    if (nice_match > s.lookahead) {
      nice_match = s.lookahead;
    }
    do {
      match = cur_match;
      if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) {
        continue;
      }
      scan += 2;
      match++;
      do {
      } while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
      len = MAX_MATCH - (strend - scan);
      scan = strend - MAX_MATCH;
      if (len > best_len) {
        s.match_start = cur_match;
        best_len = len;
        if (len >= nice_match) {
          break;
        }
        scan_end1 = _win[scan + best_len - 1];
        scan_end = _win[scan + best_len];
      }
    } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
    if (best_len <= s.lookahead) {
      return best_len;
    }
    return s.lookahead;
  };
  var fill_window = (s) => {
    const _w_size = s.w_size;
    let n, more, str;
    do {
      more = s.window_size - s.lookahead - s.strstart;
      if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
        s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0);
        s.match_start -= _w_size;
        s.strstart -= _w_size;
        s.block_start -= _w_size;
        if (s.insert > s.strstart) {
          s.insert = s.strstart;
        }
        slide_hash(s);
        more += _w_size;
      }
      if (s.strm.avail_in === 0) {
        break;
      }
      n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
      s.lookahead += n;
      if (s.lookahead + s.insert >= MIN_MATCH) {
        str = s.strstart - s.insert;
        s.ins_h = s.window[str];
        s.ins_h = HASH(s, s.ins_h, s.window[str + 1]);
        while (s.insert) {
          s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
          s.prev[str & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = str;
          str++;
          s.insert--;
          if (s.lookahead + s.insert < MIN_MATCH) {
            break;
          }
        }
      }
    } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
  };
  var deflate_stored = (s, flush) => {
    let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5;
    let len, left, have, last = 0;
    let used = s.strm.avail_in;
    do {
      len = 65535;
      have = s.bi_valid + 42 >> 3;
      if (s.strm.avail_out < have) {
        break;
      }
      have = s.strm.avail_out - have;
      left = s.strstart - s.block_start;
      if (len > left + s.strm.avail_in) {
        len = left + s.strm.avail_in;
      }
      if (len > have) {
        len = have;
      }
      if (len < min_block && (len === 0 && flush !== Z_FINISH$3 || flush === Z_NO_FLUSH$2 || len !== left + s.strm.avail_in)) {
        break;
      }
      last = flush === Z_FINISH$3 && len === left + s.strm.avail_in ? 1 : 0;
      _tr_stored_block(s, 0, 0, last);
      s.pending_buf[s.pending - 4] = len;
      s.pending_buf[s.pending - 3] = len >> 8;
      s.pending_buf[s.pending - 2] = ~len;
      s.pending_buf[s.pending - 1] = ~len >> 8;
      flush_pending(s.strm);
      if (left) {
        if (left > len) {
          left = len;
        }
        s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out);
        s.strm.next_out += left;
        s.strm.avail_out -= left;
        s.strm.total_out += left;
        s.block_start += left;
        len -= left;
      }
      if (len) {
        read_buf(s.strm, s.strm.output, s.strm.next_out, len);
        s.strm.next_out += len;
        s.strm.avail_out -= len;
        s.strm.total_out += len;
      }
    } while (last === 0);
    used -= s.strm.avail_in;
    if (used) {
      if (used >= s.w_size) {
        s.matches = 2;
        s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0);
        s.strstart = s.w_size;
        s.insert = s.strstart;
      } else {
        if (s.window_size - s.strstart <= used) {
          s.strstart -= s.w_size;
          s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
          if (s.matches < 2) {
            s.matches++;
          }
          if (s.insert > s.strstart) {
            s.insert = s.strstart;
          }
        }
        s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart);
        s.strstart += used;
        s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used;
      }
      s.block_start = s.strstart;
    }
    if (s.high_water < s.strstart) {
      s.high_water = s.strstart;
    }
    if (last) {
      return BS_FINISH_DONE;
    }
    if (flush !== Z_NO_FLUSH$2 && flush !== Z_FINISH$3 && s.strm.avail_in === 0 && s.strstart === s.block_start) {
      return BS_BLOCK_DONE;
    }
    have = s.window_size - s.strstart;
    if (s.strm.avail_in > have && s.block_start >= s.w_size) {
      s.block_start -= s.w_size;
      s.strstart -= s.w_size;
      s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
      if (s.matches < 2) {
        s.matches++;
      }
      have += s.w_size;
      if (s.insert > s.strstart) {
        s.insert = s.strstart;
      }
    }
    if (have > s.strm.avail_in) {
      have = s.strm.avail_in;
    }
    if (have) {
      read_buf(s.strm, s.window, s.strstart, have);
      s.strstart += have;
      s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have;
    }
    if (s.high_water < s.strstart) {
      s.high_water = s.strstart;
    }
    have = s.bi_valid + 42 >> 3;
    have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have;
    min_block = have > s.w_size ? s.w_size : have;
    left = s.strstart - s.block_start;
    if (left >= min_block || (left || flush === Z_FINISH$3) && flush !== Z_NO_FLUSH$2 && s.strm.avail_in === 0 && left <= have) {
      len = left > have ? have : left;
      last = flush === Z_FINISH$3 && s.strm.avail_in === 0 && len === left ? 1 : 0;
      _tr_stored_block(s, s.block_start, len, last);
      s.block_start += len;
      flush_pending(s.strm);
    }
    return last ? BS_FINISH_STARTED : BS_NEED_MORE;
  };
  var deflate_fast = (s, flush) => {
    let hash_head;
    let bflush;
    for (; ; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH$2) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) {
        s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]);
        hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = s.strstart;
      }
      if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
      }
      if (s.match_length >= MIN_MATCH) {
        bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
          s.match_length--;
          do {
            s.strstart++;
            s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]);
            hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
            s.head[s.ins_h] = s.strstart;
          } while (--s.match_length !== 0);
          s.strstart++;
        } else {
          s.strstart += s.match_length;
          s.match_length = 0;
          s.ins_h = s.window[s.strstart];
          s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
        }
      } else {
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  var deflate_slow = (s, flush) => {
    let hash_head;
    let bflush;
    let max_insert;
    for (; ; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH$2) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) {
        s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]);
        hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = s.strstart;
      }
      s.prev_length = s.match_length;
      s.prev_match = s.match_start;
      s.match_length = MIN_MATCH - 1;
      if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
        if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) {
          s.match_length = MIN_MATCH - 1;
        }
      }
      if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
        max_insert = s.strstart + s.lookahead - MIN_MATCH;
        bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
        s.lookahead -= s.prev_length - 1;
        s.prev_length -= 2;
        do {
          if (++s.strstart <= max_insert) {
            s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]);
            hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
            s.head[s.ins_h] = s.strstart;
          }
        } while (--s.prev_length !== 0);
        s.match_available = 0;
        s.match_length = MIN_MATCH - 1;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      } else if (s.match_available) {
        bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
        if (bflush) {
          flush_block_only(s, false);
        }
        s.strstart++;
        s.lookahead--;
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      } else {
        s.match_available = 1;
        s.strstart++;
        s.lookahead--;
      }
    }
    if (s.match_available) {
      bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
      s.match_available = 0;
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  var deflate_rle = (s, flush) => {
    let bflush;
    let prev;
    let scan, strend;
    const _win = s.window;
    for (; ; ) {
      if (s.lookahead <= MAX_MATCH) {
        fill_window(s);
        if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH$2) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      s.match_length = 0;
      if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
        scan = s.strstart - 1;
        prev = _win[scan];
        if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
          strend = s.strstart + MAX_MATCH;
          do {
          } while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
          s.match_length = MAX_MATCH - (strend - scan);
          if (s.match_length > s.lookahead) {
            s.match_length = s.lookahead;
          }
        }
      }
      if (s.match_length >= MIN_MATCH) {
        bflush = _tr_tally(s, 1, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        s.strstart += s.match_length;
        s.match_length = 0;
      } else {
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  var deflate_huff = (s, flush) => {
    let bflush;
    for (; ; ) {
      if (s.lookahead === 0) {
        fill_window(s);
        if (s.lookahead === 0) {
          if (flush === Z_NO_FLUSH$2) {
            return BS_NEED_MORE;
          }
          break;
        }
      }
      s.match_length = 0;
      bflush = _tr_tally(s, 0, s.window[s.strstart]);
      s.lookahead--;
      s.strstart++;
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  function Config(good_length, max_lazy, nice_length, max_chain, func) {
    this.good_length = good_length;
    this.max_lazy = max_lazy;
    this.nice_length = nice_length;
    this.max_chain = max_chain;
    this.func = func;
  }
  var configuration_table = [
    /*      good lazy nice chain */
    new Config(0, 0, 0, 0, deflate_stored),
    /* 0 store only */
    new Config(4, 4, 8, 4, deflate_fast),
    /* 1 max speed, no lazy matches */
    new Config(4, 5, 16, 8, deflate_fast),
    /* 2 */
    new Config(4, 6, 32, 32, deflate_fast),
    /* 3 */
    new Config(4, 4, 16, 16, deflate_slow),
    /* 4 lazy matches */
    new Config(8, 16, 32, 32, deflate_slow),
    /* 5 */
    new Config(8, 16, 128, 128, deflate_slow),
    /* 6 */
    new Config(8, 32, 128, 256, deflate_slow),
    /* 7 */
    new Config(32, 128, 258, 1024, deflate_slow),
    /* 8 */
    new Config(32, 258, 258, 4096, deflate_slow)
    /* 9 max compression */
  ];
  var lm_init = (s) => {
    s.window_size = 2 * s.w_size;
    zero(s.head);
    s.max_lazy_match = configuration_table[s.level].max_lazy;
    s.good_match = configuration_table[s.level].good_length;
    s.nice_match = configuration_table[s.level].nice_length;
    s.max_chain_length = configuration_table[s.level].max_chain;
    s.strstart = 0;
    s.block_start = 0;
    s.lookahead = 0;
    s.insert = 0;
    s.match_length = s.prev_length = MIN_MATCH - 1;
    s.match_available = 0;
    s.ins_h = 0;
  };
  function DeflateState() {
    this.strm = null;
    this.status = 0;
    this.pending_buf = null;
    this.pending_buf_size = 0;
    this.pending_out = 0;
    this.pending = 0;
    this.wrap = 0;
    this.gzhead = null;
    this.gzindex = 0;
    this.method = Z_DEFLATED$2;
    this.last_flush = -1;
    this.w_size = 0;
    this.w_bits = 0;
    this.w_mask = 0;
    this.window = null;
    this.window_size = 0;
    this.prev = null;
    this.head = null;
    this.ins_h = 0;
    this.hash_size = 0;
    this.hash_bits = 0;
    this.hash_mask = 0;
    this.hash_shift = 0;
    this.block_start = 0;
    this.match_length = 0;
    this.prev_match = 0;
    this.match_available = 0;
    this.strstart = 0;
    this.match_start = 0;
    this.lookahead = 0;
    this.prev_length = 0;
    this.max_chain_length = 0;
    this.max_lazy_match = 0;
    this.level = 0;
    this.strategy = 0;
    this.good_match = 0;
    this.nice_match = 0;
    this.dyn_ltree = new Uint16Array(HEAP_SIZE * 2);
    this.dyn_dtree = new Uint16Array((2 * D_CODES + 1) * 2);
    this.bl_tree = new Uint16Array((2 * BL_CODES + 1) * 2);
    zero(this.dyn_ltree);
    zero(this.dyn_dtree);
    zero(this.bl_tree);
    this.l_desc = null;
    this.d_desc = null;
    this.bl_desc = null;
    this.bl_count = new Uint16Array(MAX_BITS + 1);
    this.heap = new Uint16Array(2 * L_CODES + 1);
    zero(this.heap);
    this.heap_len = 0;
    this.heap_max = 0;
    this.depth = new Uint16Array(2 * L_CODES + 1);
    zero(this.depth);
    this.sym_buf = 0;
    this.lit_bufsize = 0;
    this.sym_next = 0;
    this.sym_end = 0;
    this.opt_len = 0;
    this.static_len = 0;
    this.matches = 0;
    this.insert = 0;
    this.bi_buf = 0;
    this.bi_valid = 0;
  }
  var deflateStateCheck = (strm) => {
    if (!strm) {
      return 1;
    }
    const s = strm.state;
    if (!s || s.strm !== strm || s.status !== INIT_STATE && //#ifdef GZIP
    s.status !== GZIP_STATE && //#endif
    s.status !== EXTRA_STATE && s.status !== NAME_STATE && s.status !== COMMENT_STATE && s.status !== HCRC_STATE && s.status !== BUSY_STATE && s.status !== FINISH_STATE) {
      return 1;
    }
    return 0;
  };
  var deflateResetKeep = (strm) => {
    if (deflateStateCheck(strm)) {
      return err(strm, Z_STREAM_ERROR$2);
    }
    strm.total_in = strm.total_out = 0;
    strm.data_type = Z_UNKNOWN;
    const s = strm.state;
    s.pending = 0;
    s.pending_out = 0;
    if (s.wrap < 0) {
      s.wrap = -s.wrap;
    }
    s.status = //#ifdef GZIP
    s.wrap === 2 ? GZIP_STATE : (
      //#endif
      s.wrap ? INIT_STATE : BUSY_STATE
    );
    strm.adler = s.wrap === 2 ? 0 : 1;
    s.last_flush = -2;
    _tr_init(s);
    return Z_OK$3;
  };
  var deflateReset = (strm) => {
    const ret = deflateResetKeep(strm);
    if (ret === Z_OK$3) {
      lm_init(strm.state);
    }
    return ret;
  };
  var deflateSetHeader = (strm, head) => {
    if (deflateStateCheck(strm) || strm.state.wrap !== 2) {
      return Z_STREAM_ERROR$2;
    }
    strm.state.gzhead = head;
    return Z_OK$3;
  };
  var deflateInit2 = (strm, level, method, windowBits, memLevel, strategy) => {
    if (!strm) {
      return Z_STREAM_ERROR$2;
    }
    let wrap = 1;
    if (level === Z_DEFAULT_COMPRESSION$1) {
      level = 6;
    }
    if (windowBits < 0) {
      wrap = 0;
      windowBits = -windowBits;
    } else if (windowBits > 15) {
      wrap = 2;
      windowBits -= 16;
    }
    if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED$2 || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED || windowBits === 8 && wrap !== 1) {
      return err(strm, Z_STREAM_ERROR$2);
    }
    if (windowBits === 8) {
      windowBits = 9;
    }
    const s = new DeflateState();
    strm.state = s;
    s.strm = strm;
    s.status = INIT_STATE;
    s.wrap = wrap;
    s.gzhead = null;
    s.w_bits = windowBits;
    s.w_size = 1 << s.w_bits;
    s.w_mask = s.w_size - 1;
    s.hash_bits = memLevel + 7;
    s.hash_size = 1 << s.hash_bits;
    s.hash_mask = s.hash_size - 1;
    s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
    s.window = new Uint8Array(s.w_size * 2);
    s.head = new Uint16Array(s.hash_size);
    s.prev = new Uint16Array(s.w_size);
    s.lit_bufsize = 1 << memLevel + 6;
    s.pending_buf_size = s.lit_bufsize * 4;
    s.pending_buf = new Uint8Array(s.pending_buf_size);
    s.sym_buf = s.lit_bufsize;
    s.sym_end = (s.lit_bufsize - 1) * 3;
    s.level = level;
    s.strategy = strategy;
    s.method = method;
    return deflateReset(strm);
  };
  var deflateInit = (strm, level) => {
    return deflateInit2(strm, level, Z_DEFLATED$2, MAX_WBITS$1, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY$1);
  };
  var deflate$2 = (strm, flush) => {
    if (deflateStateCheck(strm) || flush > Z_BLOCK$1 || flush < 0) {
      return strm ? err(strm, Z_STREAM_ERROR$2) : Z_STREAM_ERROR$2;
    }
    const s = strm.state;
    if (!strm.output || strm.avail_in !== 0 && !strm.input || s.status === FINISH_STATE && flush !== Z_FINISH$3) {
      return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR$1 : Z_STREAM_ERROR$2);
    }
    const old_flush = s.last_flush;
    s.last_flush = flush;
    if (s.pending !== 0) {
      flush_pending(strm);
      if (strm.avail_out === 0) {
        s.last_flush = -1;
        return Z_OK$3;
      }
    } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH$3) {
      return err(strm, Z_BUF_ERROR$1);
    }
    if (s.status === FINISH_STATE && strm.avail_in !== 0) {
      return err(strm, Z_BUF_ERROR$1);
    }
    if (s.status === INIT_STATE && s.wrap === 0) {
      s.status = BUSY_STATE;
    }
    if (s.status === INIT_STATE) {
      let header = Z_DEFLATED$2 + (s.w_bits - 8 << 4) << 8;
      let level_flags = -1;
      if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
        level_flags = 0;
      } else if (s.level < 6) {
        level_flags = 1;
      } else if (s.level === 6) {
        level_flags = 2;
      } else {
        level_flags = 3;
      }
      header |= level_flags << 6;
      if (s.strstart !== 0) {
        header |= PRESET_DICT;
      }
      header += 31 - header % 31;
      putShortMSB(s, header);
      if (s.strstart !== 0) {
        putShortMSB(s, strm.adler >>> 16);
        putShortMSB(s, strm.adler & 65535);
      }
      strm.adler = 1;
      s.status = BUSY_STATE;
      flush_pending(strm);
      if (s.pending !== 0) {
        s.last_flush = -1;
        return Z_OK$3;
      }
    }
    if (s.status === GZIP_STATE) {
      strm.adler = 0;
      put_byte(s, 31);
      put_byte(s, 139);
      put_byte(s, 8);
      if (!s.gzhead) {
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
        put_byte(s, OS_CODE);
        s.status = BUSY_STATE;
        flush_pending(strm);
        if (s.pending !== 0) {
          s.last_flush = -1;
          return Z_OK$3;
        }
      } else {
        put_byte(
          s,
          (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16)
        );
        put_byte(s, s.gzhead.time & 255);
        put_byte(s, s.gzhead.time >> 8 & 255);
        put_byte(s, s.gzhead.time >> 16 & 255);
        put_byte(s, s.gzhead.time >> 24 & 255);
        put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
        put_byte(s, s.gzhead.os & 255);
        if (s.gzhead.extra && s.gzhead.extra.length) {
          put_byte(s, s.gzhead.extra.length & 255);
          put_byte(s, s.gzhead.extra.length >> 8 & 255);
        }
        if (s.gzhead.hcrc) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending, 0);
        }
        s.gzindex = 0;
        s.status = EXTRA_STATE;
      }
    }
    if (s.status === EXTRA_STATE) {
      if (s.gzhead.extra) {
        let beg = s.pending;
        let left = (s.gzhead.extra.length & 65535) - s.gzindex;
        while (s.pending + left > s.pending_buf_size) {
          let copy = s.pending_buf_size - s.pending;
          s.pending_buf.set(s.gzhead.extra.subarray(s.gzindex, s.gzindex + copy), s.pending);
          s.pending = s.pending_buf_size;
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          s.gzindex += copy;
          flush_pending(strm);
          if (s.pending !== 0) {
            s.last_flush = -1;
            return Z_OK$3;
          }
          beg = 0;
          left -= copy;
        }
        let gzhead_extra = new Uint8Array(s.gzhead.extra);
        s.pending_buf.set(gzhead_extra.subarray(s.gzindex, s.gzindex + left), s.pending);
        s.pending += left;
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        s.gzindex = 0;
      }
      s.status = NAME_STATE;
    }
    if (s.status === NAME_STATE) {
      if (s.gzhead.name) {
        let beg = s.pending;
        let val;
        do {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return Z_OK$3;
            }
            beg = 0;
          }
          if (s.gzindex < s.gzhead.name.length) {
            val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
          } else {
            val = 0;
          }
          put_byte(s, val);
        } while (val !== 0);
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        s.gzindex = 0;
      }
      s.status = COMMENT_STATE;
    }
    if (s.status === COMMENT_STATE) {
      if (s.gzhead.comment) {
        let beg = s.pending;
        let val;
        do {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return Z_OK$3;
            }
            beg = 0;
          }
          if (s.gzindex < s.gzhead.comment.length) {
            val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
          } else {
            val = 0;
          }
          put_byte(s, val);
        } while (val !== 0);
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
      }
      s.status = HCRC_STATE;
    }
    if (s.status === HCRC_STATE) {
      if (s.gzhead.hcrc) {
        if (s.pending + 2 > s.pending_buf_size) {
          flush_pending(strm);
          if (s.pending !== 0) {
            s.last_flush = -1;
            return Z_OK$3;
          }
        }
        put_byte(s, strm.adler & 255);
        put_byte(s, strm.adler >> 8 & 255);
        strm.adler = 0;
      }
      s.status = BUSY_STATE;
      flush_pending(strm);
      if (s.pending !== 0) {
        s.last_flush = -1;
        return Z_OK$3;
      }
    }
    if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH$2 && s.status !== FINISH_STATE) {
      let bstate = s.level === 0 ? deflate_stored(s, flush) : s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
      if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
        s.status = FINISH_STATE;
      }
      if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
        if (strm.avail_out === 0) {
          s.last_flush = -1;
        }
        return Z_OK$3;
      }
      if (bstate === BS_BLOCK_DONE) {
        if (flush === Z_PARTIAL_FLUSH) {
          _tr_align(s);
        } else if (flush !== Z_BLOCK$1) {
          _tr_stored_block(s, 0, 0, false);
          if (flush === Z_FULL_FLUSH$1) {
            zero(s.head);
            if (s.lookahead === 0) {
              s.strstart = 0;
              s.block_start = 0;
              s.insert = 0;
            }
          }
        }
        flush_pending(strm);
        if (strm.avail_out === 0) {
          s.last_flush = -1;
          return Z_OK$3;
        }
      }
    }
    if (flush !== Z_FINISH$3) {
      return Z_OK$3;
    }
    if (s.wrap <= 0) {
      return Z_STREAM_END$3;
    }
    if (s.wrap === 2) {
      put_byte(s, strm.adler & 255);
      put_byte(s, strm.adler >> 8 & 255);
      put_byte(s, strm.adler >> 16 & 255);
      put_byte(s, strm.adler >> 24 & 255);
      put_byte(s, strm.total_in & 255);
      put_byte(s, strm.total_in >> 8 & 255);
      put_byte(s, strm.total_in >> 16 & 255);
      put_byte(s, strm.total_in >> 24 & 255);
    } else {
      putShortMSB(s, strm.adler >>> 16);
      putShortMSB(s, strm.adler & 65535);
    }
    flush_pending(strm);
    if (s.wrap > 0) {
      s.wrap = -s.wrap;
    }
    return s.pending !== 0 ? Z_OK$3 : Z_STREAM_END$3;
  };
  var deflateEnd = (strm) => {
    if (deflateStateCheck(strm)) {
      return Z_STREAM_ERROR$2;
    }
    const status = strm.state.status;
    strm.state = null;
    return status === BUSY_STATE ? err(strm, Z_DATA_ERROR$2) : Z_OK$3;
  };
  var deflateSetDictionary = (strm, dictionary) => {
    let dictLength = dictionary.length;
    if (deflateStateCheck(strm)) {
      return Z_STREAM_ERROR$2;
    }
    const s = strm.state;
    const wrap = s.wrap;
    if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) {
      return Z_STREAM_ERROR$2;
    }
    if (wrap === 1) {
      strm.adler = adler32_1(strm.adler, dictionary, dictLength, 0);
    }
    s.wrap = 0;
    if (dictLength >= s.w_size) {
      if (wrap === 0) {
        zero(s.head);
        s.strstart = 0;
        s.block_start = 0;
        s.insert = 0;
      }
      let tmpDict = new Uint8Array(s.w_size);
      tmpDict.set(dictionary.subarray(dictLength - s.w_size, dictLength), 0);
      dictionary = tmpDict;
      dictLength = s.w_size;
    }
    const avail = strm.avail_in;
    const next = strm.next_in;
    const input = strm.input;
    strm.avail_in = dictLength;
    strm.next_in = 0;
    strm.input = dictionary;
    fill_window(s);
    while (s.lookahead >= MIN_MATCH) {
      let str = s.strstart;
      let n = s.lookahead - (MIN_MATCH - 1);
      do {
        s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
        s.prev[str & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = str;
        str++;
      } while (--n);
      s.strstart = str;
      s.lookahead = MIN_MATCH - 1;
      fill_window(s);
    }
    s.strstart += s.lookahead;
    s.block_start = s.strstart;
    s.insert = s.lookahead;
    s.lookahead = 0;
    s.match_length = s.prev_length = MIN_MATCH - 1;
    s.match_available = 0;
    strm.next_in = next;
    strm.input = input;
    strm.avail_in = avail;
    s.wrap = wrap;
    return Z_OK$3;
  };
  var deflateInit_1 = deflateInit;
  var deflateInit2_1 = deflateInit2;
  var deflateReset_1 = deflateReset;
  var deflateResetKeep_1 = deflateResetKeep;
  var deflateSetHeader_1 = deflateSetHeader;
  var deflate_2$1 = deflate$2;
  var deflateEnd_1 = deflateEnd;
  var deflateSetDictionary_1 = deflateSetDictionary;
  var deflateInfo = "pako deflate (from Nodeca project)";
  var deflate_1$2 = {
    deflateInit: deflateInit_1,
    deflateInit2: deflateInit2_1,
    deflateReset: deflateReset_1,
    deflateResetKeep: deflateResetKeep_1,
    deflateSetHeader: deflateSetHeader_1,
    deflate: deflate_2$1,
    deflateEnd: deflateEnd_1,
    deflateSetDictionary: deflateSetDictionary_1,
    deflateInfo
  };
  var _has = (obj, key) => {
    return Object.prototype.hasOwnProperty.call(obj, key);
  };
  var assign = function(obj) {
    const sources = Array.prototype.slice.call(arguments, 1);
    while (sources.length) {
      const source = sources.shift();
      if (!source) {
        continue;
      }
      if (typeof source !== "object") {
        throw new TypeError(source + "must be non-object");
      }
      for (const p in source) {
        if (_has(source, p)) {
          obj[p] = source[p];
        }
      }
    }
    return obj;
  };
  var flattenChunks = (chunks) => {
    let len = 0;
    for (let i = 0, l = chunks.length; i < l; i++) {
      len += chunks[i].length;
    }
    const result = new Uint8Array(len);
    for (let i = 0, pos = 0, l = chunks.length; i < l; i++) {
      let chunk = chunks[i];
      result.set(chunk, pos);
      pos += chunk.length;
    }
    return result;
  };
  var common = {
    assign,
    flattenChunks
  };
  var STR_APPLY_UIA_OK = true;
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch (__) {
    STR_APPLY_UIA_OK = false;
  }
  var _utf8len = new Uint8Array(256);
  for (let q = 0; q < 256; q++) {
    _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
  }
  _utf8len[254] = _utf8len[254] = 1;
  var string2buf = (str) => {
    if (typeof TextEncoder === "function" && TextEncoder.prototype.encode) {
      return new TextEncoder().encode(str);
    }
    let buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
    for (m_pos = 0; m_pos < str_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
    }
    buf = new Uint8Array(buf_len);
    for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      if (c < 128) {
        buf[i++] = c;
      } else if (c < 2048) {
        buf[i++] = 192 | c >>> 6;
        buf[i++] = 128 | c & 63;
      } else if (c < 65536) {
        buf[i++] = 224 | c >>> 12;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      } else {
        buf[i++] = 240 | c >>> 18;
        buf[i++] = 128 | c >>> 12 & 63;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      }
    }
    return buf;
  };
  var buf2binstring = (buf, len) => {
    if (len < 65534) {
      if (buf.subarray && STR_APPLY_UIA_OK) {
        return String.fromCharCode.apply(null, buf.length === len ? buf : buf.subarray(0, len));
      }
    }
    let result = "";
    for (let i = 0; i < len; i++) {
      result += String.fromCharCode(buf[i]);
    }
    return result;
  };
  var buf2string = (buf, max) => {
    const len = max || buf.length;
    if (typeof TextDecoder === "function" && TextDecoder.prototype.decode) {
      return new TextDecoder().decode(buf.subarray(0, max));
    }
    let i, out;
    const utf16buf = new Array(len * 2);
    for (out = 0, i = 0; i < len; ) {
      let c = buf[i++];
      if (c < 128) {
        utf16buf[out++] = c;
        continue;
      }
      let c_len = _utf8len[c];
      if (c_len > 4) {
        utf16buf[out++] = 65533;
        i += c_len - 1;
        continue;
      }
      c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
      while (c_len > 1 && i < len) {
        c = c << 6 | buf[i++] & 63;
        c_len--;
      }
      if (c_len > 1) {
        utf16buf[out++] = 65533;
        continue;
      }
      if (c < 65536) {
        utf16buf[out++] = c;
      } else {
        c -= 65536;
        utf16buf[out++] = 55296 | c >> 10 & 1023;
        utf16buf[out++] = 56320 | c & 1023;
      }
    }
    return buf2binstring(utf16buf, out);
  };
  var utf8border = (buf, max) => {
    max = max || buf.length;
    if (max > buf.length) {
      max = buf.length;
    }
    let pos = max - 1;
    while (pos >= 0 && (buf[pos] & 192) === 128) {
      pos--;
    }
    if (pos < 0) {
      return max;
    }
    if (pos === 0) {
      return max;
    }
    return pos + _utf8len[buf[pos]] > max ? pos : max;
  };
  var strings = {
    string2buf,
    buf2string,
    utf8border
  };
  function ZStream() {
    this.input = null;
    this.next_in = 0;
    this.avail_in = 0;
    this.total_in = 0;
    this.output = null;
    this.next_out = 0;
    this.avail_out = 0;
    this.total_out = 0;
    this.msg = "";
    this.state = null;
    this.data_type = 2;
    this.adler = 0;
  }
  var zstream = ZStream;
  var toString$1 = Object.prototype.toString;
  var {
    Z_NO_FLUSH: Z_NO_FLUSH$1,
    Z_SYNC_FLUSH,
    Z_FULL_FLUSH,
    Z_FINISH: Z_FINISH$2,
    Z_OK: Z_OK$2,
    Z_STREAM_END: Z_STREAM_END$2,
    Z_DEFAULT_COMPRESSION,
    Z_DEFAULT_STRATEGY,
    Z_DEFLATED: Z_DEFLATED$1
  } = constants$2;
  function Deflate$1(options) {
    this.options = common.assign({
      level: Z_DEFAULT_COMPRESSION,
      method: Z_DEFLATED$1,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: Z_DEFAULT_STRATEGY
    }, options || {});
    let opt = this.options;
    if (opt.raw && opt.windowBits > 0) {
      opt.windowBits = -opt.windowBits;
    } else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) {
      opt.windowBits += 16;
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new zstream();
    this.strm.avail_out = 0;
    let status = deflate_1$2.deflateInit2(
      this.strm,
      opt.level,
      opt.method,
      opt.windowBits,
      opt.memLevel,
      opt.strategy
    );
    if (status !== Z_OK$2) {
      throw new Error(messages[status]);
    }
    if (opt.header) {
      deflate_1$2.deflateSetHeader(this.strm, opt.header);
    }
    if (opt.dictionary) {
      let dict;
      if (typeof opt.dictionary === "string") {
        dict = strings.string2buf(opt.dictionary);
      } else if (toString$1.call(opt.dictionary) === "[object ArrayBuffer]") {
        dict = new Uint8Array(opt.dictionary);
      } else {
        dict = opt.dictionary;
      }
      status = deflate_1$2.deflateSetDictionary(this.strm, dict);
      if (status !== Z_OK$2) {
        throw new Error(messages[status]);
      }
      this._dict_set = true;
    }
  }
  Deflate$1.prototype.push = function(data, flush_mode) {
    const strm = this.strm;
    const chunkSize = this.options.chunkSize;
    let status, _flush_mode;
    if (this.ended) {
      return false;
    }
    if (flush_mode === ~~flush_mode) _flush_mode = flush_mode;
    else _flush_mode = flush_mode === true ? Z_FINISH$2 : Z_NO_FLUSH$1;
    if (typeof data === "string") {
      strm.input = strings.string2buf(data);
    } else if (toString$1.call(data) === "[object ArrayBuffer]") {
      strm.input = new Uint8Array(data);
    } else {
      strm.input = data;
    }
    strm.next_in = 0;
    strm.avail_in = strm.input.length;
    for (; ; ) {
      if (strm.avail_out === 0) {
        strm.output = new Uint8Array(chunkSize);
        strm.next_out = 0;
        strm.avail_out = chunkSize;
      }
      if ((_flush_mode === Z_SYNC_FLUSH || _flush_mode === Z_FULL_FLUSH) && strm.avail_out <= 6) {
        this.onData(strm.output.subarray(0, strm.next_out));
        strm.avail_out = 0;
        continue;
      }
      status = deflate_1$2.deflate(strm, _flush_mode);
      if (status === Z_STREAM_END$2) {
        if (strm.next_out > 0) {
          this.onData(strm.output.subarray(0, strm.next_out));
        }
        status = deflate_1$2.deflateEnd(this.strm);
        this.onEnd(status);
        this.ended = true;
        return status === Z_OK$2;
      }
      if (strm.avail_out === 0) {
        this.onData(strm.output);
        continue;
      }
      if (_flush_mode > 0 && strm.next_out > 0) {
        this.onData(strm.output.subarray(0, strm.next_out));
        strm.avail_out = 0;
        continue;
      }
      if (strm.avail_in === 0) break;
    }
    return true;
  };
  Deflate$1.prototype.onData = function(chunk) {
    this.chunks.push(chunk);
  };
  Deflate$1.prototype.onEnd = function(status) {
    if (status === Z_OK$2) {
      this.result = common.flattenChunks(this.chunks);
    }
    this.chunks = [];
    this.err = status;
    this.msg = this.strm.msg;
  };
  function deflate$1(input, options) {
    const deflator = new Deflate$1(options);
    deflator.push(input, true);
    if (deflator.err) {
      throw deflator.msg || messages[deflator.err];
    }
    return deflator.result;
  }
  function deflateRaw$1(input, options) {
    options = options || {};
    options.raw = true;
    return deflate$1(input, options);
  }
  function gzip$1(input, options) {
    options = options || {};
    options.gzip = true;
    return deflate$1(input, options);
  }
  var Deflate_1$1 = Deflate$1;
  var deflate_2 = deflate$1;
  var deflateRaw_1$1 = deflateRaw$1;
  var gzip_1$1 = gzip$1;
  var constants$1 = constants$2;
  var deflate_1$1 = {
    Deflate: Deflate_1$1,
    deflate: deflate_2,
    deflateRaw: deflateRaw_1$1,
    gzip: gzip_1$1,
    constants: constants$1
  };
  var BAD$1 = 16209;
  var TYPE$1 = 16191;
  var inffast = function inflate_fast(strm, start) {
    let _in;
    let last;
    let _out;
    let beg;
    let end;
    let dmax;
    let wsize;
    let whave;
    let wnext;
    let s_window;
    let hold;
    let bits;
    let lcode;
    let dcode;
    let lmask;
    let dmask;
    let here;
    let op;
    let len;
    let dist;
    let from;
    let from_source;
    let input, output;
    const state = strm.state;
    _in = strm.next_in;
    input = strm.input;
    last = _in + (strm.avail_in - 5);
    _out = strm.next_out;
    output = strm.output;
    beg = _out - (start - strm.avail_out);
    end = _out + (strm.avail_out - 257);
    dmax = state.dmax;
    wsize = state.wsize;
    whave = state.whave;
    wnext = state.wnext;
    s_window = state.window;
    hold = state.hold;
    bits = state.bits;
    lcode = state.lencode;
    dcode = state.distcode;
    lmask = (1 << state.lenbits) - 1;
    dmask = (1 << state.distbits) - 1;
    top:
      do {
        if (bits < 15) {
          hold += input[_in++] << bits;
          bits += 8;
          hold += input[_in++] << bits;
          bits += 8;
        }
        here = lcode[hold & lmask];
        dolen:
          for (; ; ) {
            op = here >>> 24;
            hold >>>= op;
            bits -= op;
            op = here >>> 16 & 255;
            if (op === 0) {
              output[_out++] = here & 65535;
            } else if (op & 16) {
              len = here & 65535;
              op &= 15;
              if (op) {
                if (bits < op) {
                  hold += input[_in++] << bits;
                  bits += 8;
                }
                len += hold & (1 << op) - 1;
                hold >>>= op;
                bits -= op;
              }
              if (bits < 15) {
                hold += input[_in++] << bits;
                bits += 8;
                hold += input[_in++] << bits;
                bits += 8;
              }
              here = dcode[hold & dmask];
              dodist:
                for (; ; ) {
                  op = here >>> 24;
                  hold >>>= op;
                  bits -= op;
                  op = here >>> 16 & 255;
                  if (op & 16) {
                    dist = here & 65535;
                    op &= 15;
                    if (bits < op) {
                      hold += input[_in++] << bits;
                      bits += 8;
                      if (bits < op) {
                        hold += input[_in++] << bits;
                        bits += 8;
                      }
                    }
                    dist += hold & (1 << op) - 1;
                    if (dist > dmax) {
                      strm.msg = "invalid distance too far back";
                      state.mode = BAD$1;
                      break top;
                    }
                    hold >>>= op;
                    bits -= op;
                    op = _out - beg;
                    if (dist > op) {
                      op = dist - op;
                      if (op > whave) {
                        if (state.sane) {
                          strm.msg = "invalid distance too far back";
                          state.mode = BAD$1;
                          break top;
                        }
                      }
                      from = 0;
                      from_source = s_window;
                      if (wnext === 0) {
                        from += wsize - op;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = _out - dist;
                          from_source = output;
                        }
                      } else if (wnext < op) {
                        from += wsize + wnext - op;
                        op -= wnext;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = 0;
                          if (wnext < len) {
                            op = wnext;
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist;
                            from_source = output;
                          }
                        }
                      } else {
                        from += wnext - op;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = _out - dist;
                          from_source = output;
                        }
                      }
                      while (len > 2) {
                        output[_out++] = from_source[from++];
                        output[_out++] = from_source[from++];
                        output[_out++] = from_source[from++];
                        len -= 3;
                      }
                      if (len) {
                        output[_out++] = from_source[from++];
                        if (len > 1) {
                          output[_out++] = from_source[from++];
                        }
                      }
                    } else {
                      from = _out - dist;
                      do {
                        output[_out++] = output[from++];
                        output[_out++] = output[from++];
                        output[_out++] = output[from++];
                        len -= 3;
                      } while (len > 2);
                      if (len) {
                        output[_out++] = output[from++];
                        if (len > 1) {
                          output[_out++] = output[from++];
                        }
                      }
                    }
                  } else if ((op & 64) === 0) {
                    here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                    continue dodist;
                  } else {
                    strm.msg = "invalid distance code";
                    state.mode = BAD$1;
                    break top;
                  }
                  break;
                }
            } else if ((op & 64) === 0) {
              here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
              continue dolen;
            } else if (op & 32) {
              state.mode = TYPE$1;
              break top;
            } else {
              strm.msg = "invalid literal/length code";
              state.mode = BAD$1;
              break top;
            }
            break;
          }
      } while (_in < last && _out < end);
    len = bits >> 3;
    _in -= len;
    bits -= len << 3;
    hold &= (1 << bits) - 1;
    strm.next_in = _in;
    strm.next_out = _out;
    strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
    strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
    state.hold = hold;
    state.bits = bits;
    return;
  };
  var MAXBITS = 15;
  var ENOUGH_LENS$1 = 852;
  var ENOUGH_DISTS$1 = 592;
  var CODES$1 = 0;
  var LENS$1 = 1;
  var DISTS$1 = 2;
  var lbase = new Uint16Array([
    /* Length codes 257..285 base */
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
  ]);
  var lext = new Uint8Array([
    /* Length codes 257..285 extra */
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    16,
    72,
    78
  ]);
  var dbase = new Uint16Array([
    /* Distance codes 0..29 base */
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577,
    0,
    0
  ]);
  var dext = new Uint8Array([
    /* Distance codes 0..29 extra */
    16,
    16,
    16,
    16,
    17,
    17,
    18,
    18,
    19,
    19,
    20,
    20,
    21,
    21,
    22,
    22,
    23,
    23,
    24,
    24,
    25,
    25,
    26,
    26,
    27,
    27,
    28,
    28,
    29,
    29,
    64,
    64
  ]);
  var inflate_table = (type, lens, lens_index, codes, table, table_index, work, opts) => {
    const bits = opts.bits;
    let len = 0;
    let sym = 0;
    let min = 0, max = 0;
    let root = 0;
    let curr = 0;
    let drop = 0;
    let left = 0;
    let used = 0;
    let huff = 0;
    let incr;
    let fill;
    let low;
    let mask;
    let next;
    let base = null;
    let match;
    const count = new Uint16Array(MAXBITS + 1);
    const offs = new Uint16Array(MAXBITS + 1);
    let extra = null;
    let here_bits, here_op, here_val;
    for (len = 0; len <= MAXBITS; len++) {
      count[len] = 0;
    }
    for (sym = 0; sym < codes; sym++) {
      count[lens[lens_index + sym]]++;
    }
    root = bits;
    for (max = MAXBITS; max >= 1; max--) {
      if (count[max] !== 0) {
        break;
      }
    }
    if (root > max) {
      root = max;
    }
    if (max === 0) {
      table[table_index++] = 1 << 24 | 64 << 16 | 0;
      table[table_index++] = 1 << 24 | 64 << 16 | 0;
      opts.bits = 1;
      return 0;
    }
    for (min = 1; min < max; min++) {
      if (count[min] !== 0) {
        break;
      }
    }
    if (root < min) {
      root = min;
    }
    left = 1;
    for (len = 1; len <= MAXBITS; len++) {
      left <<= 1;
      left -= count[len];
      if (left < 0) {
        return -1;
      }
    }
    if (left > 0 && (type === CODES$1 || max !== 1)) {
      return -1;
    }
    offs[1] = 0;
    for (len = 1; len < MAXBITS; len++) {
      offs[len + 1] = offs[len] + count[len];
    }
    for (sym = 0; sym < codes; sym++) {
      if (lens[lens_index + sym] !== 0) {
        work[offs[lens[lens_index + sym]]++] = sym;
      }
    }
    if (type === CODES$1) {
      base = extra = work;
      match = 20;
    } else if (type === LENS$1) {
      base = lbase;
      extra = lext;
      match = 257;
    } else {
      base = dbase;
      extra = dext;
      match = 0;
    }
    huff = 0;
    sym = 0;
    len = min;
    next = table_index;
    curr = root;
    drop = 0;
    low = -1;
    used = 1 << root;
    mask = used - 1;
    if (type === LENS$1 && used > ENOUGH_LENS$1 || type === DISTS$1 && used > ENOUGH_DISTS$1) {
      return 1;
    }
    for (; ; ) {
      here_bits = len - drop;
      if (work[sym] + 1 < match) {
        here_op = 0;
        here_val = work[sym];
      } else if (work[sym] >= match) {
        here_op = extra[work[sym] - match];
        here_val = base[work[sym] - match];
      } else {
        here_op = 32 + 64;
        here_val = 0;
      }
      incr = 1 << len - drop;
      fill = 1 << curr;
      min = fill;
      do {
        fill -= incr;
        table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
      } while (fill !== 0);
      incr = 1 << len - 1;
      while (huff & incr) {
        incr >>= 1;
      }
      if (incr !== 0) {
        huff &= incr - 1;
        huff += incr;
      } else {
        huff = 0;
      }
      sym++;
      if (--count[len] === 0) {
        if (len === max) {
          break;
        }
        len = lens[lens_index + work[sym]];
      }
      if (len > root && (huff & mask) !== low) {
        if (drop === 0) {
          drop = root;
        }
        next += min;
        curr = len - drop;
        left = 1 << curr;
        while (curr + drop < max) {
          left -= count[curr + drop];
          if (left <= 0) {
            break;
          }
          curr++;
          left <<= 1;
        }
        used += 1 << curr;
        if (type === LENS$1 && used > ENOUGH_LENS$1 || type === DISTS$1 && used > ENOUGH_DISTS$1) {
          return 1;
        }
        low = huff & mask;
        table[low] = root << 24 | curr << 16 | next - table_index | 0;
      }
    }
    if (huff !== 0) {
      table[next + huff] = len - drop << 24 | 64 << 16 | 0;
    }
    opts.bits = root;
    return 0;
  };
  var inftrees = inflate_table;
  var CODES = 0;
  var LENS = 1;
  var DISTS = 2;
  var {
    Z_FINISH: Z_FINISH$1,
    Z_BLOCK,
    Z_TREES,
    Z_OK: Z_OK$1,
    Z_STREAM_END: Z_STREAM_END$1,
    Z_NEED_DICT: Z_NEED_DICT$1,
    Z_STREAM_ERROR: Z_STREAM_ERROR$1,
    Z_DATA_ERROR: Z_DATA_ERROR$1,
    Z_MEM_ERROR: Z_MEM_ERROR$1,
    Z_BUF_ERROR,
    Z_DEFLATED
  } = constants$2;
  var HEAD = 16180;
  var FLAGS = 16181;
  var TIME = 16182;
  var OS = 16183;
  var EXLEN = 16184;
  var EXTRA = 16185;
  var NAME = 16186;
  var COMMENT = 16187;
  var HCRC = 16188;
  var DICTID = 16189;
  var DICT = 16190;
  var TYPE = 16191;
  var TYPEDO = 16192;
  var STORED = 16193;
  var COPY_ = 16194;
  var COPY = 16195;
  var TABLE = 16196;
  var LENLENS = 16197;
  var CODELENS = 16198;
  var LEN_ = 16199;
  var LEN = 16200;
  var LENEXT = 16201;
  var DIST = 16202;
  var DISTEXT = 16203;
  var MATCH = 16204;
  var LIT = 16205;
  var CHECK = 16206;
  var LENGTH = 16207;
  var DONE = 16208;
  var BAD = 16209;
  var MEM = 16210;
  var SYNC = 16211;
  var ENOUGH_LENS = 852;
  var ENOUGH_DISTS = 592;
  var MAX_WBITS = 15;
  var DEF_WBITS = MAX_WBITS;
  var zswap32 = (q) => {
    return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
  };
  function InflateState() {
    this.strm = null;
    this.mode = 0;
    this.last = false;
    this.wrap = 0;
    this.havedict = false;
    this.flags = 0;
    this.dmax = 0;
    this.check = 0;
    this.total = 0;
    this.head = null;
    this.wbits = 0;
    this.wsize = 0;
    this.whave = 0;
    this.wnext = 0;
    this.window = null;
    this.hold = 0;
    this.bits = 0;
    this.length = 0;
    this.offset = 0;
    this.extra = 0;
    this.lencode = null;
    this.distcode = null;
    this.lenbits = 0;
    this.distbits = 0;
    this.ncode = 0;
    this.nlen = 0;
    this.ndist = 0;
    this.have = 0;
    this.next = null;
    this.lens = new Uint16Array(320);
    this.work = new Uint16Array(288);
    this.lendyn = null;
    this.distdyn = null;
    this.sane = 0;
    this.back = 0;
    this.was = 0;
  }
  var inflateStateCheck = (strm) => {
    if (!strm) {
      return 1;
    }
    const state = strm.state;
    if (!state || state.strm !== strm || state.mode < HEAD || state.mode > SYNC) {
      return 1;
    }
    return 0;
  };
  var inflateResetKeep = (strm) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    strm.total_in = strm.total_out = state.total = 0;
    strm.msg = "";
    if (state.wrap) {
      strm.adler = state.wrap & 1;
    }
    state.mode = HEAD;
    state.last = 0;
    state.havedict = 0;
    state.flags = -1;
    state.dmax = 32768;
    state.head = null;
    state.hold = 0;
    state.bits = 0;
    state.lencode = state.lendyn = new Int32Array(ENOUGH_LENS);
    state.distcode = state.distdyn = new Int32Array(ENOUGH_DISTS);
    state.sane = 1;
    state.back = -1;
    return Z_OK$1;
  };
  var inflateReset = (strm) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    state.wsize = 0;
    state.whave = 0;
    state.wnext = 0;
    return inflateResetKeep(strm);
  };
  var inflateReset2 = (strm, windowBits) => {
    let wrap;
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    if (windowBits < 0) {
      wrap = 0;
      windowBits = -windowBits;
    } else {
      wrap = (windowBits >> 4) + 5;
      if (windowBits < 48) {
        windowBits &= 15;
      }
    }
    if (windowBits && (windowBits < 8 || windowBits > 15)) {
      return Z_STREAM_ERROR$1;
    }
    if (state.window !== null && state.wbits !== windowBits) {
      state.window = null;
    }
    state.wrap = wrap;
    state.wbits = windowBits;
    return inflateReset(strm);
  };
  var inflateInit2 = (strm, windowBits) => {
    if (!strm) {
      return Z_STREAM_ERROR$1;
    }
    const state = new InflateState();
    strm.state = state;
    state.strm = strm;
    state.window = null;
    state.mode = HEAD;
    const ret = inflateReset2(strm, windowBits);
    if (ret !== Z_OK$1) {
      strm.state = null;
    }
    return ret;
  };
  var inflateInit = (strm) => {
    return inflateInit2(strm, DEF_WBITS);
  };
  var virgin = true;
  var lenfix;
  var distfix;
  var fixedtables = (state) => {
    if (virgin) {
      lenfix = new Int32Array(512);
      distfix = new Int32Array(32);
      let sym = 0;
      while (sym < 144) {
        state.lens[sym++] = 8;
      }
      while (sym < 256) {
        state.lens[sym++] = 9;
      }
      while (sym < 280) {
        state.lens[sym++] = 7;
      }
      while (sym < 288) {
        state.lens[sym++] = 8;
      }
      inftrees(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
      sym = 0;
      while (sym < 32) {
        state.lens[sym++] = 5;
      }
      inftrees(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
      virgin = false;
    }
    state.lencode = lenfix;
    state.lenbits = 9;
    state.distcode = distfix;
    state.distbits = 5;
  };
  var updatewindow = (strm, src, end, copy) => {
    let dist;
    const state = strm.state;
    if (state.window === null) {
      state.wsize = 1 << state.wbits;
      state.wnext = 0;
      state.whave = 0;
      state.window = new Uint8Array(state.wsize);
    }
    if (copy >= state.wsize) {
      state.window.set(src.subarray(end - state.wsize, end), 0);
      state.wnext = 0;
      state.whave = state.wsize;
    } else {
      dist = state.wsize - state.wnext;
      if (dist > copy) {
        dist = copy;
      }
      state.window.set(src.subarray(end - copy, end - copy + dist), state.wnext);
      copy -= dist;
      if (copy) {
        state.window.set(src.subarray(end - copy, end), 0);
        state.wnext = copy;
        state.whave = state.wsize;
      } else {
        state.wnext += dist;
        if (state.wnext === state.wsize) {
          state.wnext = 0;
        }
        if (state.whave < state.wsize) {
          state.whave += dist;
        }
      }
    }
    return 0;
  };
  var inflate$2 = (strm, flush) => {
    let state;
    let input, output;
    let next;
    let put;
    let have, left;
    let hold;
    let bits;
    let _in, _out;
    let copy;
    let from;
    let from_source;
    let here = 0;
    let here_bits, here_op, here_val;
    let last_bits, last_op, last_val;
    let len;
    let ret;
    const hbuf = new Uint8Array(4);
    let opts;
    let n;
    const order = (
      /* permutation of code lengths */
      new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15])
    );
    if (inflateStateCheck(strm) || !strm.output || !strm.input && strm.avail_in !== 0) {
      return Z_STREAM_ERROR$1;
    }
    state = strm.state;
    if (state.mode === TYPE) {
      state.mode = TYPEDO;
    }
    put = strm.next_out;
    output = strm.output;
    left = strm.avail_out;
    next = strm.next_in;
    input = strm.input;
    have = strm.avail_in;
    hold = state.hold;
    bits = state.bits;
    _in = have;
    _out = left;
    ret = Z_OK$1;
    inf_leave:
      for (; ; ) {
        switch (state.mode) {
          case HEAD:
            if (state.wrap === 0) {
              state.mode = TYPEDO;
              break;
            }
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.wrap & 2 && hold === 35615) {
              if (state.wbits === 0) {
                state.wbits = 15;
              }
              state.check = 0;
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32_1(state.check, hbuf, 2, 0);
              hold = 0;
              bits = 0;
              state.mode = FLAGS;
              break;
            }
            if (state.head) {
              state.head.done = false;
            }
            if (!(state.wrap & 1) || /* check if zlib header allowed */
            (((hold & 255) << 8) + (hold >> 8)) % 31) {
              strm.msg = "incorrect header check";
              state.mode = BAD;
              break;
            }
            if ((hold & 15) !== Z_DEFLATED) {
              strm.msg = "unknown compression method";
              state.mode = BAD;
              break;
            }
            hold >>>= 4;
            bits -= 4;
            len = (hold & 15) + 8;
            if (state.wbits === 0) {
              state.wbits = len;
            }
            if (len > 15 || len > state.wbits) {
              strm.msg = "invalid window size";
              state.mode = BAD;
              break;
            }
            state.dmax = 1 << state.wbits;
            state.flags = 0;
            strm.adler = state.check = 1;
            state.mode = hold & 512 ? DICTID : TYPE;
            hold = 0;
            bits = 0;
            break;
          case FLAGS:
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.flags = hold;
            if ((state.flags & 255) !== Z_DEFLATED) {
              strm.msg = "unknown compression method";
              state.mode = BAD;
              break;
            }
            if (state.flags & 57344) {
              strm.msg = "unknown header flags set";
              state.mode = BAD;
              break;
            }
            if (state.head) {
              state.head.text = hold >> 8 & 1;
            }
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32_1(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = TIME;
          /* falls through */
          case TIME:
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.head) {
              state.head.time = hold;
            }
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              hbuf[2] = hold >>> 16 & 255;
              hbuf[3] = hold >>> 24 & 255;
              state.check = crc32_1(state.check, hbuf, 4, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = OS;
          /* falls through */
          case OS:
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.head) {
              state.head.xflags = hold & 255;
              state.head.os = hold >> 8;
            }
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32_1(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = EXLEN;
          /* falls through */
          case EXLEN:
            if (state.flags & 1024) {
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.length = hold;
              if (state.head) {
                state.head.extra_len = hold;
              }
              if (state.flags & 512 && state.wrap & 4) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc32_1(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
            } else if (state.head) {
              state.head.extra = null;
            }
            state.mode = EXTRA;
          /* falls through */
          case EXTRA:
            if (state.flags & 1024) {
              copy = state.length;
              if (copy > have) {
                copy = have;
              }
              if (copy) {
                if (state.head) {
                  len = state.head.extra_len - state.length;
                  if (!state.head.extra) {
                    state.head.extra = new Uint8Array(state.head.extra_len);
                  }
                  state.head.extra.set(
                    input.subarray(
                      next,
                      // extra field is limited to 65536 bytes
                      // - no need for additional size check
                      next + copy
                    ),
                    /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                    len
                  );
                }
                if (state.flags & 512 && state.wrap & 4) {
                  state.check = crc32_1(state.check, input, copy, next);
                }
                have -= copy;
                next += copy;
                state.length -= copy;
              }
              if (state.length) {
                break inf_leave;
              }
            }
            state.length = 0;
            state.mode = NAME;
          /* falls through */
          case NAME:
            if (state.flags & 2048) {
              if (have === 0) {
                break inf_leave;
              }
              copy = 0;
              do {
                len = input[next + copy++];
                if (state.head && len && state.length < 65536) {
                  state.head.name += String.fromCharCode(len);
                }
              } while (len && copy < have);
              if (state.flags & 512 && state.wrap & 4) {
                state.check = crc32_1(state.check, input, copy, next);
              }
              have -= copy;
              next += copy;
              if (len) {
                break inf_leave;
              }
            } else if (state.head) {
              state.head.name = null;
            }
            state.length = 0;
            state.mode = COMMENT;
          /* falls through */
          case COMMENT:
            if (state.flags & 4096) {
              if (have === 0) {
                break inf_leave;
              }
              copy = 0;
              do {
                len = input[next + copy++];
                if (state.head && len && state.length < 65536) {
                  state.head.comment += String.fromCharCode(len);
                }
              } while (len && copy < have);
              if (state.flags & 512 && state.wrap & 4) {
                state.check = crc32_1(state.check, input, copy, next);
              }
              have -= copy;
              next += copy;
              if (len) {
                break inf_leave;
              }
            } else if (state.head) {
              state.head.comment = null;
            }
            state.mode = HCRC;
          /* falls through */
          case HCRC:
            if (state.flags & 512) {
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.wrap & 4 && hold !== (state.check & 65535)) {
                strm.msg = "header crc mismatch";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            if (state.head) {
              state.head.hcrc = state.flags >> 9 & 1;
              state.head.done = true;
            }
            strm.adler = state.check = 0;
            state.mode = TYPE;
            break;
          case DICTID:
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            strm.adler = state.check = zswap32(hold);
            hold = 0;
            bits = 0;
            state.mode = DICT;
          /* falls through */
          case DICT:
            if (state.havedict === 0) {
              strm.next_out = put;
              strm.avail_out = left;
              strm.next_in = next;
              strm.avail_in = have;
              state.hold = hold;
              state.bits = bits;
              return Z_NEED_DICT$1;
            }
            strm.adler = state.check = 1;
            state.mode = TYPE;
          /* falls through */
          case TYPE:
            if (flush === Z_BLOCK || flush === Z_TREES) {
              break inf_leave;
            }
          /* falls through */
          case TYPEDO:
            if (state.last) {
              hold >>>= bits & 7;
              bits -= bits & 7;
              state.mode = CHECK;
              break;
            }
            while (bits < 3) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.last = hold & 1;
            hold >>>= 1;
            bits -= 1;
            switch (hold & 3) {
              case 0:
                state.mode = STORED;
                break;
              case 1:
                fixedtables(state);
                state.mode = LEN_;
                if (flush === Z_TREES) {
                  hold >>>= 2;
                  bits -= 2;
                  break inf_leave;
                }
                break;
              case 2:
                state.mode = TABLE;
                break;
              case 3:
                strm.msg = "invalid block type";
                state.mode = BAD;
            }
            hold >>>= 2;
            bits -= 2;
            break;
          case STORED:
            hold >>>= bits & 7;
            bits -= bits & 7;
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
              strm.msg = "invalid stored block lengths";
              state.mode = BAD;
              break;
            }
            state.length = hold & 65535;
            hold = 0;
            bits = 0;
            state.mode = COPY_;
            if (flush === Z_TREES) {
              break inf_leave;
            }
          /* falls through */
          case COPY_:
            state.mode = COPY;
          /* falls through */
          case COPY:
            copy = state.length;
            if (copy) {
              if (copy > have) {
                copy = have;
              }
              if (copy > left) {
                copy = left;
              }
              if (copy === 0) {
                break inf_leave;
              }
              output.set(input.subarray(next, next + copy), put);
              have -= copy;
              next += copy;
              left -= copy;
              put += copy;
              state.length -= copy;
              break;
            }
            state.mode = TYPE;
            break;
          case TABLE:
            while (bits < 14) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.nlen = (hold & 31) + 257;
            hold >>>= 5;
            bits -= 5;
            state.ndist = (hold & 31) + 1;
            hold >>>= 5;
            bits -= 5;
            state.ncode = (hold & 15) + 4;
            hold >>>= 4;
            bits -= 4;
            if (state.nlen > 286 || state.ndist > 30) {
              strm.msg = "too many length or distance symbols";
              state.mode = BAD;
              break;
            }
            state.have = 0;
            state.mode = LENLENS;
          /* falls through */
          case LENLENS:
            while (state.have < state.ncode) {
              while (bits < 3) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.lens[order[state.have++]] = hold & 7;
              hold >>>= 3;
              bits -= 3;
            }
            while (state.have < 19) {
              state.lens[order[state.have++]] = 0;
            }
            state.lencode = state.lendyn;
            state.lenbits = 7;
            opts = { bits: state.lenbits };
            ret = inftrees(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
            state.lenbits = opts.bits;
            if (ret) {
              strm.msg = "invalid code lengths set";
              state.mode = BAD;
              break;
            }
            state.have = 0;
            state.mode = CODELENS;
          /* falls through */
          case CODELENS:
            while (state.have < state.nlen + state.ndist) {
              for (; ; ) {
                here = state.lencode[hold & (1 << state.lenbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (here_val < 16) {
                hold >>>= here_bits;
                bits -= here_bits;
                state.lens[state.have++] = here_val;
              } else {
                if (here_val === 16) {
                  n = here_bits + 2;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  if (state.have === 0) {
                    strm.msg = "invalid bit length repeat";
                    state.mode = BAD;
                    break;
                  }
                  len = state.lens[state.have - 1];
                  copy = 3 + (hold & 3);
                  hold >>>= 2;
                  bits -= 2;
                } else if (here_val === 17) {
                  n = here_bits + 3;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  len = 0;
                  copy = 3 + (hold & 7);
                  hold >>>= 3;
                  bits -= 3;
                } else {
                  n = here_bits + 7;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  len = 0;
                  copy = 11 + (hold & 127);
                  hold >>>= 7;
                  bits -= 7;
                }
                if (state.have + copy > state.nlen + state.ndist) {
                  strm.msg = "invalid bit length repeat";
                  state.mode = BAD;
                  break;
                }
                while (copy--) {
                  state.lens[state.have++] = len;
                }
              }
            }
            if (state.mode === BAD) {
              break;
            }
            if (state.lens[256] === 0) {
              strm.msg = "invalid code -- missing end-of-block";
              state.mode = BAD;
              break;
            }
            state.lenbits = 9;
            opts = { bits: state.lenbits };
            ret = inftrees(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
            state.lenbits = opts.bits;
            if (ret) {
              strm.msg = "invalid literal/lengths set";
              state.mode = BAD;
              break;
            }
            state.distbits = 6;
            state.distcode = state.distdyn;
            opts = { bits: state.distbits };
            ret = inftrees(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
            state.distbits = opts.bits;
            if (ret) {
              strm.msg = "invalid distances set";
              state.mode = BAD;
              break;
            }
            state.mode = LEN_;
            if (flush === Z_TREES) {
              break inf_leave;
            }
          /* falls through */
          case LEN_:
            state.mode = LEN;
          /* falls through */
          case LEN:
            if (have >= 6 && left >= 258) {
              strm.next_out = put;
              strm.avail_out = left;
              strm.next_in = next;
              strm.avail_in = have;
              state.hold = hold;
              state.bits = bits;
              inffast(strm, _out);
              put = strm.next_out;
              output = strm.output;
              left = strm.avail_out;
              next = strm.next_in;
              input = strm.input;
              have = strm.avail_in;
              hold = state.hold;
              bits = state.bits;
              if (state.mode === TYPE) {
                state.back = -1;
              }
              break;
            }
            state.back = 0;
            for (; ; ) {
              here = state.lencode[hold & (1 << state.lenbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) {
                break;
              }
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (here_op && (here_op & 240) === 0) {
              last_bits = here_bits;
              last_op = here_op;
              last_val = here_val;
              for (; ; ) {
                here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (last_bits + here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              hold >>>= last_bits;
              bits -= last_bits;
              state.back += last_bits;
            }
            hold >>>= here_bits;
            bits -= here_bits;
            state.back += here_bits;
            state.length = here_val;
            if (here_op === 0) {
              state.mode = LIT;
              break;
            }
            if (here_op & 32) {
              state.back = -1;
              state.mode = TYPE;
              break;
            }
            if (here_op & 64) {
              strm.msg = "invalid literal/length code";
              state.mode = BAD;
              break;
            }
            state.extra = here_op & 15;
            state.mode = LENEXT;
          /* falls through */
          case LENEXT:
            if (state.extra) {
              n = state.extra;
              while (bits < n) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.length += hold & (1 << state.extra) - 1;
              hold >>>= state.extra;
              bits -= state.extra;
              state.back += state.extra;
            }
            state.was = state.length;
            state.mode = DIST;
          /* falls through */
          case DIST:
            for (; ; ) {
              here = state.distcode[hold & (1 << state.distbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) {
                break;
              }
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if ((here_op & 240) === 0) {
              last_bits = here_bits;
              last_op = here_op;
              last_val = here_val;
              for (; ; ) {
                here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (last_bits + here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              hold >>>= last_bits;
              bits -= last_bits;
              state.back += last_bits;
            }
            hold >>>= here_bits;
            bits -= here_bits;
            state.back += here_bits;
            if (here_op & 64) {
              strm.msg = "invalid distance code";
              state.mode = BAD;
              break;
            }
            state.offset = here_val;
            state.extra = here_op & 15;
            state.mode = DISTEXT;
          /* falls through */
          case DISTEXT:
            if (state.extra) {
              n = state.extra;
              while (bits < n) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.offset += hold & (1 << state.extra) - 1;
              hold >>>= state.extra;
              bits -= state.extra;
              state.back += state.extra;
            }
            if (state.offset > state.dmax) {
              strm.msg = "invalid distance too far back";
              state.mode = BAD;
              break;
            }
            state.mode = MATCH;
          /* falls through */
          case MATCH:
            if (left === 0) {
              break inf_leave;
            }
            copy = _out - left;
            if (state.offset > copy) {
              copy = state.offset - copy;
              if (copy > state.whave) {
                if (state.sane) {
                  strm.msg = "invalid distance too far back";
                  state.mode = BAD;
                  break;
                }
              }
              if (copy > state.wnext) {
                copy -= state.wnext;
                from = state.wsize - copy;
              } else {
                from = state.wnext - copy;
              }
              if (copy > state.length) {
                copy = state.length;
              }
              from_source = state.window;
            } else {
              from_source = output;
              from = put - state.offset;
              copy = state.length;
            }
            if (copy > left) {
              copy = left;
            }
            left -= copy;
            state.length -= copy;
            do {
              output[put++] = from_source[from++];
            } while (--copy);
            if (state.length === 0) {
              state.mode = LEN;
            }
            break;
          case LIT:
            if (left === 0) {
              break inf_leave;
            }
            output[put++] = state.length;
            left--;
            state.mode = LEN;
            break;
          case CHECK:
            if (state.wrap) {
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold |= input[next++] << bits;
                bits += 8;
              }
              _out -= left;
              strm.total_out += _out;
              state.total += _out;
              if (state.wrap & 4 && _out) {
                strm.adler = state.check = /*UPDATE_CHECK(state.check, put - _out, _out);*/
                state.flags ? crc32_1(state.check, output, _out, put - _out) : adler32_1(state.check, output, _out, put - _out);
              }
              _out = left;
              if (state.wrap & 4 && (state.flags ? hold : zswap32(hold)) !== state.check) {
                strm.msg = "incorrect data check";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            state.mode = LENGTH;
          /* falls through */
          case LENGTH:
            if (state.wrap && state.flags) {
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.wrap & 4 && hold !== (state.total & 4294967295)) {
                strm.msg = "incorrect length check";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            state.mode = DONE;
          /* falls through */
          case DONE:
            ret = Z_STREAM_END$1;
            break inf_leave;
          case BAD:
            ret = Z_DATA_ERROR$1;
            break inf_leave;
          case MEM:
            return Z_MEM_ERROR$1;
          case SYNC:
          /* falls through */
          default:
            return Z_STREAM_ERROR$1;
        }
      }
    strm.next_out = put;
    strm.avail_out = left;
    strm.next_in = next;
    strm.avail_in = have;
    state.hold = hold;
    state.bits = bits;
    if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH$1)) {
      if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) ;
    }
    _in -= strm.avail_in;
    _out -= strm.avail_out;
    strm.total_in += _in;
    strm.total_out += _out;
    state.total += _out;
    if (state.wrap & 4 && _out) {
      strm.adler = state.check = /*UPDATE_CHECK(state.check, strm.next_out - _out, _out);*/
      state.flags ? crc32_1(state.check, output, _out, strm.next_out - _out) : adler32_1(state.check, output, _out, strm.next_out - _out);
    }
    strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
    if ((_in === 0 && _out === 0 || flush === Z_FINISH$1) && ret === Z_OK$1) {
      ret = Z_BUF_ERROR;
    }
    return ret;
  };
  var inflateEnd = (strm) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    let state = strm.state;
    if (state.window) {
      state.window = null;
    }
    strm.state = null;
    return Z_OK$1;
  };
  var inflateGetHeader = (strm, head) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    if ((state.wrap & 2) === 0) {
      return Z_STREAM_ERROR$1;
    }
    state.head = head;
    head.done = false;
    return Z_OK$1;
  };
  var inflateSetDictionary = (strm, dictionary) => {
    const dictLength = dictionary.length;
    let state;
    let dictid;
    let ret;
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    state = strm.state;
    if (state.wrap !== 0 && state.mode !== DICT) {
      return Z_STREAM_ERROR$1;
    }
    if (state.mode === DICT) {
      dictid = 1;
      dictid = adler32_1(dictid, dictionary, dictLength, 0);
      if (dictid !== state.check) {
        return Z_DATA_ERROR$1;
      }
    }
    ret = updatewindow(strm, dictionary, dictLength, dictLength);
    if (ret) {
      state.mode = MEM;
      return Z_MEM_ERROR$1;
    }
    state.havedict = 1;
    return Z_OK$1;
  };
  var inflateReset_1 = inflateReset;
  var inflateReset2_1 = inflateReset2;
  var inflateResetKeep_1 = inflateResetKeep;
  var inflateInit_1 = inflateInit;
  var inflateInit2_1 = inflateInit2;
  var inflate_2$1 = inflate$2;
  var inflateEnd_1 = inflateEnd;
  var inflateGetHeader_1 = inflateGetHeader;
  var inflateSetDictionary_1 = inflateSetDictionary;
  var inflateInfo = "pako inflate (from Nodeca project)";
  var inflate_1$2 = {
    inflateReset: inflateReset_1,
    inflateReset2: inflateReset2_1,
    inflateResetKeep: inflateResetKeep_1,
    inflateInit: inflateInit_1,
    inflateInit2: inflateInit2_1,
    inflate: inflate_2$1,
    inflateEnd: inflateEnd_1,
    inflateGetHeader: inflateGetHeader_1,
    inflateSetDictionary: inflateSetDictionary_1,
    inflateInfo
  };
  function GZheader() {
    this.text = 0;
    this.time = 0;
    this.xflags = 0;
    this.os = 0;
    this.extra = null;
    this.extra_len = 0;
    this.name = "";
    this.comment = "";
    this.hcrc = 0;
    this.done = false;
  }
  var gzheader = GZheader;
  var toString = Object.prototype.toString;
  var {
    Z_NO_FLUSH,
    Z_FINISH,
    Z_OK,
    Z_STREAM_END,
    Z_NEED_DICT,
    Z_STREAM_ERROR,
    Z_DATA_ERROR,
    Z_MEM_ERROR
  } = constants$2;
  function Inflate$1(options) {
    this.options = common.assign({
      chunkSize: 1024 * 64,
      windowBits: 15,
      to: ""
    }, options || {});
    const opt = this.options;
    if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
      opt.windowBits = -opt.windowBits;
      if (opt.windowBits === 0) {
        opt.windowBits = -15;
      }
    }
    if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) {
      opt.windowBits += 32;
    }
    if (opt.windowBits > 15 && opt.windowBits < 48) {
      if ((opt.windowBits & 15) === 0) {
        opt.windowBits |= 15;
      }
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new zstream();
    this.strm.avail_out = 0;
    let status = inflate_1$2.inflateInit2(
      this.strm,
      opt.windowBits
    );
    if (status !== Z_OK) {
      throw new Error(messages[status]);
    }
    this.header = new gzheader();
    inflate_1$2.inflateGetHeader(this.strm, this.header);
    if (opt.dictionary) {
      if (typeof opt.dictionary === "string") {
        opt.dictionary = strings.string2buf(opt.dictionary);
      } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
        opt.dictionary = new Uint8Array(opt.dictionary);
      }
      if (opt.raw) {
        status = inflate_1$2.inflateSetDictionary(this.strm, opt.dictionary);
        if (status !== Z_OK) {
          throw new Error(messages[status]);
        }
      }
    }
  }
  Inflate$1.prototype.push = function(data, flush_mode) {
    const strm = this.strm;
    const chunkSize = this.options.chunkSize;
    const dictionary = this.options.dictionary;
    let status, _flush_mode, last_avail_out;
    if (this.ended) return false;
    if (flush_mode === ~~flush_mode) _flush_mode = flush_mode;
    else _flush_mode = flush_mode === true ? Z_FINISH : Z_NO_FLUSH;
    if (toString.call(data) === "[object ArrayBuffer]") {
      strm.input = new Uint8Array(data);
    } else {
      strm.input = data;
    }
    strm.next_in = 0;
    strm.avail_in = strm.input.length;
    for (; ; ) {
      if (strm.avail_out === 0) {
        strm.output = new Uint8Array(chunkSize);
        strm.next_out = 0;
        strm.avail_out = chunkSize;
      }
      status = inflate_1$2.inflate(strm, _flush_mode);
      if (status === Z_NEED_DICT && dictionary) {
        status = inflate_1$2.inflateSetDictionary(strm, dictionary);
        if (status === Z_OK) {
          status = inflate_1$2.inflate(strm, _flush_mode);
        } else if (status === Z_DATA_ERROR) {
          status = Z_NEED_DICT;
        }
      }
      while (strm.avail_in > 0 && status === Z_STREAM_END && strm.state.wrap > 0 && data[strm.next_in] !== 0) {
        inflate_1$2.inflateReset(strm);
        status = inflate_1$2.inflate(strm, _flush_mode);
      }
      switch (status) {
        case Z_STREAM_ERROR:
        case Z_DATA_ERROR:
        case Z_NEED_DICT:
        case Z_MEM_ERROR:
          this.onEnd(status);
          this.ended = true;
          return false;
      }
      last_avail_out = strm.avail_out;
      if (strm.next_out) {
        if (strm.avail_out === 0 || status === Z_STREAM_END) {
          if (this.options.to === "string") {
            let next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
            let tail = strm.next_out - next_out_utf8;
            let utf8str = strings.buf2string(strm.output, next_out_utf8);
            strm.next_out = tail;
            strm.avail_out = chunkSize - tail;
            if (tail) strm.output.set(strm.output.subarray(next_out_utf8, next_out_utf8 + tail), 0);
            this.onData(utf8str);
          } else {
            this.onData(strm.output.length === strm.next_out ? strm.output : strm.output.subarray(0, strm.next_out));
          }
        }
      }
      if (status === Z_OK && last_avail_out === 0) continue;
      if (status === Z_STREAM_END) {
        status = inflate_1$2.inflateEnd(this.strm);
        this.onEnd(status);
        this.ended = true;
        return true;
      }
      if (strm.avail_in === 0) break;
    }
    return true;
  };
  Inflate$1.prototype.onData = function(chunk) {
    this.chunks.push(chunk);
  };
  Inflate$1.prototype.onEnd = function(status) {
    if (status === Z_OK) {
      if (this.options.to === "string") {
        this.result = this.chunks.join("");
      } else {
        this.result = common.flattenChunks(this.chunks);
      }
    }
    this.chunks = [];
    this.err = status;
    this.msg = this.strm.msg;
  };
  function inflate$1(input, options) {
    const inflator = new Inflate$1(options);
    inflator.push(input);
    if (inflator.err) throw inflator.msg || messages[inflator.err];
    return inflator.result;
  }
  function inflateRaw$1(input, options) {
    options = options || {};
    options.raw = true;
    return inflate$1(input, options);
  }
  var Inflate_1$1 = Inflate$1;
  var inflate_2 = inflate$1;
  var inflateRaw_1$1 = inflateRaw$1;
  var ungzip$1 = inflate$1;
  var constants = constants$2;
  var inflate_1$1 = {
    Inflate: Inflate_1$1,
    inflate: inflate_2,
    inflateRaw: inflateRaw_1$1,
    ungzip: ungzip$1,
    constants
  };
  var { Deflate, deflate, deflateRaw, gzip } = deflate_1$1;
  var { Inflate, inflate, inflateRaw, ungzip } = inflate_1$1;
  var Deflate_1 = Deflate;
  var deflate_1 = deflate;
  var deflateRaw_1 = deflateRaw;
  var gzip_1 = gzip;
  var Inflate_1 = Inflate;
  var inflate_1 = inflate;
  var inflateRaw_1 = inflateRaw;
  var ungzip_1 = ungzip;
  var constants_1 = constants$2;
  var pako = {
    Deflate: Deflate_1,
    deflate: deflate_1,
    deflateRaw: deflateRaw_1,
    gzip: gzip_1,
    Inflate: Inflate_1,
    inflate: inflate_1,
    inflateRaw: inflateRaw_1,
    ungzip: ungzip_1,
    constants: constants_1
  };

  // playground/ShareManager.ts
  var ShareManager = class {
    /**
     * Encode source code into a URL-safe fragment string.
     */
    static encode(source) {
      const bytes = new TextEncoder().encode(source);
      const compressed = pako.deflate(bytes);
      return this.base64urlEncode(compressed);
    }
    /**
     * Decode a URL fragment back to source code.
     */
    static decode(fragment) {
      const compressed = this.base64urlDecode(fragment);
      const bytes = pako.inflate(compressed);
      return new TextDecoder().decode(bytes);
    }
    /**
     * Generate a shareable URL for the given source.
     */
    static createShareUrl(source) {
      const encoded = this.encode(source);
      const url = new URL(window.location.href);
      url.hash = "code=" + encoded;
      return url.toString();
    }
    /**
     * Check if the current URL contains a shared program.
     */
    static getSharedCode() {
      const hash = window.location.hash;
      if (!hash.startsWith("#code=")) return null;
      try {
        return this.decode(hash.slice(6));
      } catch {
        return null;
      }
    }
    /**
     * Copy text to clipboard with fallback.
     */
    static async copyToClipboard(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        return ok;
      }
    }
    static base64urlEncode(data) {
      let binary = "";
      for (let i = 0; i < data.length; i++) {
        binary += String.fromCharCode(data[i]);
      }
      return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    static base64urlDecode(str) {
      let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4 !== 0) b64 += "=";
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes;
    }
  };

  // playground/embed.ts
  var EmbedPlayer = class {
    constructor() {
      this.currentIO = null;
      this.running = false;
      this.source = "";
      this.outputEl = document.getElementById("output");
      this.canvasEl = document.getElementById("graphics-canvas");
      this.runBtn = document.getElementById("run-btn");
      this.stopBtn = document.getElementById("stop-btn");
      this.statusEl = document.getElementById("embed-status");
      this.canvasScreen = new CanvasScreen(this.canvasEl);
      this.webAudio = new WebAudio();
      this.runBtn.addEventListener("click", () => this.run());
      this.stopBtn.addEventListener("click", () => this.stop());
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.running) {
          this.stop();
        } else if (this.running && this.currentIO) {
          e.preventDefault();
          if (e.key.length === 1) {
            this.currentIO.pushKey(e.key);
          } else {
            const keyMap = {
              "ArrowUp": "\0H",
              "ArrowDown": "\0P",
              "ArrowLeft": "\0K",
              "ArrowRight": "\0M",
              "Home": "\0G",
              "End": "\0O",
              "PageUp": "\0I",
              "PageDown": "\0Q",
              "Insert": "\0R",
              "Delete": "\0S",
              "Enter": "\r",
              "Backspace": "\b",
              "Tab": "	"
            };
            const mapped = keyMap[e.key];
            if (mapped) this.currentIO.pushKey(mapped);
          }
        }
      });
      this.loadSource();
      if (this.source) {
        this.run();
      }
    }
    loadSource() {
      const shared = ShareManager.getSharedCode();
      if (shared) {
        this.source = shared;
        return;
      }
      this.appendText("No program loaded.\nUse #code=... in the URL to embed a program.\n");
    }
    appendText(text) {
      this.outputEl.textContent += text;
      const area = document.getElementById("output-area");
      area.scrollTop = area.scrollHeight;
    }
    async run() {
      if (this.running || !this.source) return;
      this.running = true;
      this.runBtn.disabled = true;
      this.stopBtn.disabled = false;
      this.statusEl.textContent = "Running...";
      this.outputEl.textContent = "";
      this.canvasEl.style.display = "none";
      const io = new BrowserIO(
        (text) => this.appendText(text),
        (prompt) => this.promptInput(prompt),
        () => {
          this.outputEl.textContent = "";
        },
        this.canvasScreen,
        this.webAudio,
        (mode) => {
          this.canvasEl.style.display = "block";
        }
      );
      this.currentIO = io;
      const jbasic = new JBasic(io);
      const result = await jbasic.run(this.source);
      if (result.hasErrors) {
        const err2 = result.firstError;
        if (err2.code !== "Interrupted" /* Interrupted */) {
          const errSpan = document.createElement("span");
          errSpan.className = "output-error";
          errSpan.textContent = "\n" + err2.toString();
          this.outputEl.appendChild(errSpan);
        }
      } else if (this.running) {
        this.appendText("\n--- Program finished ---");
      }
      this.running = false;
      this.currentIO = null;
      this.runBtn.disabled = false;
      this.stopBtn.disabled = true;
      this.statusEl.textContent = "Ready";
      this.canvasEl.style.display = "none";
    }
    stop() {
      if (!this.running) return;
      if (this.currentIO) {
        this.currentIO.stop();
      }
      this.appendText("\n--- Program stopped ---");
      this.running = false;
      this.runBtn.disabled = false;
      this.stopBtn.disabled = true;
      this.statusEl.textContent = "Ready";
      this.canvasEl.style.display = "none";
    }
    promptInput(prompt) {
      return new Promise((resolve) => {
        const area = document.getElementById("output-area");
        const line = document.createElement("div");
        line.className = "input-line";
        const label = document.createElement("span");
        label.textContent = prompt;
        const input = document.createElement("input");
        input.type = "text";
        input.autofocus = true;
        line.appendChild(label);
        line.appendChild(input);
        this.outputEl.appendChild(line);
        area.scrollTop = area.scrollHeight;
        input.focus();
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            const val = input.value;
            line.textContent = prompt + val;
            this.appendText("\n");
            resolve(val);
          }
        });
      });
    }
  };
  document.addEventListener("DOMContentLoaded", () => {
    new EmbedPlayer();
  });
})();
/*! Bundled license information:

pako/dist/pako.esm.mjs:
  (*! pako 2.1.0 https://github.com/nodeca/pako @license (MIT AND Zlib) *)
*/
