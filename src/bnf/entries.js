"use strict";

const entries = [
  {
    "special": "^(?:\\||\\(|\\)|\\?|\\*|\\+|\\.\\.\\.|\\.\\.|\\.|::=|;|ε|<START_OF_CONTENT>|<NO_WHITESPACE>|<END_OF_LINE>)"
  },
  {
    "escaped-backtick": "^\\\\`"
  },
  {
    "backtick": "^`"
  },
  {
    "integer": "^(?:-?(?:0|[1-9][0-9]*))"
  },
  {
    "name": "^[\\w~]+"
  },
  {
    "type": "^\\[[^\\]]+\\]"
  },
  {
    "unassigned": "^[^\\s]+"
  }
];

export default entries;
