MOV B, 31
          MOV D, 0xE8
          MOV C, 8
bit:      MOV A, B
          AND A, 128
          JZ zero
          MOV [D], '1'
          JMP shift
zero:     MOV [D], '0'
shift:    SHL B, 1
          INC D
          DEC C
          JNZ bit
          HLT
