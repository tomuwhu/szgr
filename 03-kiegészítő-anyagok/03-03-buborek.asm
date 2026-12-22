JMP start
arr:    DB 5
        DB 3
        DB 5
        DB 1
        DB 4
        DB 2
start:  MOV D, 7
pass:   MOV B, arr
pair:   MOV A, [B]
        MOV C, [B+1]
        CMP A, C
        JBE keep
        MOV [B], C
        MOV [B+1], A
keep:   INC B
        CMP B, D
        JB pair
        DEC D
        CMP D, arr
        JA pass
        HLT
