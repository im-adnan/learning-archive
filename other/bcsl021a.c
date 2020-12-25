#include<stdio.h>
#include<string.h>
#include<stdlib.h>
int main() {
  int i, v, sw, max = 0;
  char vtr_name[20], name[10], name1[10] = "zoe", name2[10] = "ben", name3[10] = "tim", name4[10] = "no_choice";
  FILE * fp;
  int zoe = 0, ben = 0, tim = 0, nochoice = 0;
  for (i = 0; i < 100; i++) {
    printf("\n1.Cast Your vote.(maximum 100 votes can be casted)\n2.Display and store voting Result.\n3.Find winner.\n4.End program.\n\n");
    printf("Enter choice: \n");
    scanf("%d", & sw);
    switch (sw) {
    case 1:
      {
        printf("voter %d Enter Your Name:", i + 1);
        scanf("%s", & vtr_name[i + 1]);
        printf("\n\n......votar candidate List and symbol........\n\n");
        printf("1.zoe for '!!'\n2.ben for '@@'\n3.tim for '##'\n4.No choice\n\n");
        printf("Your vote:");
        scanf("%d", & v);
        if (v == 1) {
          zoe = zoe + 1;
          if (zoe >= max) {
            max = zoe;
            strcpy(name, name1);
          }
        } else if (v == 2) {
          ben = ben + 1;
          if (ben >= max) {
            max = ben;
            strcpy(name, name2);
          }
        } else if (v == 3) {
          tim = tim + 1;
          if (tim >= max) {
            max = tim;
            strcpy(name, name3);
          }
        } else { nochoice++;
          if (nochoice >= max) {
            max = nochoice;
            strcpy(name, name4);
          }
        }
        break;
        case 2: 
        printf("\n\n............Voting result Candidate-Wise............\n\n");
        printf("zoe : %d\n", zoe);
        printf("ben : %d\n", ben);
        printf("tim : %d\n", tim);
        printf("No Choice: %d\n\n", nochoice);
        fp = fopen("program.txt", "w");
        if (fp == NULL) {
          puts("cannot open file");
          exit(1);
        }
        fprintf(fp, "\n\n............Voting result Candidate-Wise............\n\n");
        fprintf(fp, "zoe : %d\n", zoe);
        fprintf(fp, "ben : %d\n", ben);
        fprintf(fp, "tim : %d\n", tim);
        fprintf(fp, "No Choice: %d\n\n", nochoice);
        fprintf(fp, "\nThe Winner Vote Counted : %d\n", max);
        fprintf(fp, "Winner Name: %s\n", name);
        break;
        case 3: 
        printf("\nThe Winner Vote Counted : %d\n", max);
        printf("Winner Name: %s\n", name);
        break;
        case 4: goto exit;
        default: 
        printf("\n!!!....Wrong Choice....!!!\n\n");
        break;
        exit: exit(0);
      }
    }
  }
  return 0;
}