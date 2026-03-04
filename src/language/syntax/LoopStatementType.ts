enum LoopStatementType {
    /** WHILE {condition} {body} WEND */
    While = 'While',
    /** DO UNTIL {condition} {body} LOOP */
    DoUntil = 'DoUntil',
    /** DO WHILE {condition} {body} LOOP */
    DoWhile = 'DoWhile',
    /** DO {body} LOOP UNTIL {condition} */
    LoopUntil = 'LoopUntil',
    /** DO {body} LOOP WHILE {condition} */
    LoopWhile = 'LoopWhile',
}

export default LoopStatementType;
