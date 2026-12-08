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
    "hyphen": "^-"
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
