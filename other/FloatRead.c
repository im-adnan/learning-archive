#include <stdio.h>
#include <stdlib.h>

struct ravalue
{
    float n;
};
int main()
{
    FILE *infile;
    int i;
    float sum=0, avg;
        struct ravalue ra;
        infile =fopen("ran.dat","r");
        if (infile == NULL)
        {
            fprintf(stderr, "\nError opening file\n");
            exit(1);
        }
        printf("Data is: \n");
        for(i=0; i<=9 ;i++)
        {
            fread(&ra, sizeof(ra),1,infile);
            printf("\n %f", ra.n);
            sum += ra.n;
        }
        avg =sum/10;
        printf("\n Average = %.2f", avg);
        fclose (infile);
}