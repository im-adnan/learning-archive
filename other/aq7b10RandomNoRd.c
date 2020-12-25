#include <stdio.h>

int main()
 {
  // creating a FILE variable
  FILE *fptr;
  
  // integer variables
  int num;
  
  // open the file in write mode
  fptr = fopen("program.txt", "r");
  
  // open file for reading
  fptr = fopen("program.txt", "r");
  
  // display numbers
  printf("\nNumbers:\n");
  while ( (num = getw(fptr)) != EOF ) {
    printf("%d\n", num);
  }
  
  printf("\nEnd of file.\n");
  
  // close connection
  fclose(fptr);
  
  return 0;
}