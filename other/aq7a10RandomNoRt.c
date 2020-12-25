#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main()
{
    // creating file pointer to work with files
    FILE *fptr;

    //Integer Variable
    float num, i;

    // opening file in writing mode
    fptr = fopen("ran.dat", "w");

    printf("File created successfully!\n");

    srand(time(NULL));

    printf("The random numbers Written to File are: ");
    for (i = 0; i < 5; i++) {
         num = ((float)rand()/RAND_MAX)+0.5;
         printf("%f ", num);
        putw(num, fptr);
    }
    for (i = 0; i < 5; i++) {
         num = ((float)rand()/RAND_MAX)+(-1.5);
        printf("%f ", num);
        putw(num, fptr);
    }

    return 0;
}