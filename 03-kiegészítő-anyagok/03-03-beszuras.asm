JMP start
arr:    DB 5
        DB 3
        DB 5
        DB 1
        DB 4
        DB 2
start:  MOV D, arr
        INC D
outer:  MOV A, [D]
        MOV B, D
seek:   CMP B, arr
        JE put
        MOV C, [B-1]
        CMP C, A
        JBE put
        MOV [B], C
        DEC B
        JMP seek
put:    MOV [B], A
        INC D
        CMP D, 8
        JB outer
        HLT
