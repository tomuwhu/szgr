JMP start
arr:    DB 5
        DB 3
        DB 5
        DB 1
        DB 4
        DB 2
start:  MOV D, arr
outer:  MOV C, D
        MOV B, D
        INC B
scan:   MOV A, [B]
        CMP A, [C]
        JAE keep
        MOV C, B
keep:   INC B
        CMP B, 8
        JB scan
        CMP C, D
        JE next
        MOV A, [D]
        MOV B, [C]
        MOV [D], B
        MOV [C], A
next:   INC D
        CMP D, 7
        JB outer
        HLT
