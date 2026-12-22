MOV A, 2
          MOV B, 0x60
fill:     MOV [B], A
          INC B
          INC A
          CMP A, 32
          JB fill
          MOV C, 2
outer:    MOV A, C
          MUL C
          CMP A, 31
          JA done
          MOV B, C
          ADD B, 0x5E
          MOV D, [B]
          CMP D, 0xFF
          JE advance
          MOV B, A
          ADD B, 0x5E
mark:     MOV [B], 0xFF
          ADD B, C
          CMP B, 0x7E
          JB mark
advance:  INC C
          JMP outer
done:     MOV B, 0x60
          MOV C, 0
          MOV D, 0
read:     MOV A, [B]
          CMP A, 0xFF
          JE skip
          INC C
          ADD D, A
skip:     INC B
          CMP B, 0x7E
          JB read
          HLT
