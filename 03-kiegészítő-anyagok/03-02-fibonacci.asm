MOV A, 0
          MOV B, 1
          MOV D, 0x60
again:    MOV [D], A
          INC D
          MOV C, A
          ADD C, B
          JC last
          MOV A, B
          MOV B, C
          JMP again
last:     MOV [D], B
          HLT
