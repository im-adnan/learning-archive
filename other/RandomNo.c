#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main()
{
    int lower = 1, upper = 100, count = 10;

    // creating file pointer to work with files
    FILE *fptr;

    //Integer Variable
    int num;

    // opening file in writing mode
    fptr = fopen("ran.dat", "w");

    // exiting program 
    if (fptr != NULL) {
    printf("File created successfully!\n");
  }
  else {
    printf("Failed to create the file.\n");
    // exit status for OS that an error occurred
    return -1;
  }

    srand(time(0));

    printf("The random numbers are: ");
    for (int i = 0; i < count; i++) {
        int num = (rand() % (upper - lower + 1)) + lower;
        printf("%d ", num);
        putw(num, fptr);
    }

    return 0;
}