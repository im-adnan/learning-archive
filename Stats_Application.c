#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main()
{
    int data[199], i=0;    //array of data
    double data_in, min=0.0, max=0.0;     //max and min of data set
    double sum = 0.0, avg, std_dev, range;     //average, standard deviation, range of data set
    FILE *fpin;

    fpin = fopen("data.txt","r");

    for(i=0;i<199;i++)
    {
        fscanf(fpin, "%lf", &data_in);
       if (data[i]>max)
       {
           max = data[i];
       }
       if (data[i]<min)
       {
           min = data[i];
       }
    }
        for(i=0;i<199;i++)
        {
           fscanf(fpin, "%lf", &data_in);
           sum += data[i];
           avg = sum / 200.0;
        }
    printf("The minimum value of this data set is %lf.\n", min);
    printf("The maximum value of this data set is %lf.\n", max);
    printf("The average value of this data set is %lf.\n", avg);

    fclose(fpin); // Close File after Reading


    return 0;
}
