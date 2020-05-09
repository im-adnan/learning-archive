#include<stdio.h>
#include<conio.h>
#include<math.h>
int main()
{
    int val,even=0,odd=0,sum_even=0,sum_odd=0,avg_even,avg_odd;
    switch(val)
    {
        case 1:  printf("\nEnter value\n ");
                             scanf("%d",&val);
                             if(val==0)
                             {
                                      goto last;
                             }
                             else if(val%2==0)
                             {
                                      even++;
                                      sum_even=sum_even+val;
                                      goto first;
                             }
                             else
                             {
                                      odd++;
                                      sum_odd=sum_odd+val;
                                      goto first;
                             }
        case 2:  avg_even=sum_even/even;
                   avg_odd=sum_odd/odd;
                   printf("\n\n\t\tYour Total Even No is %d",even);
                   printf("\n\n\t\tYour Total Odd No. is %d",odd);
                   printf("\n\n\t\tYour Avg value of Even is %d",avg_even);
                   printf("\n\n\t\tYour Avg value of Odd is %d",avg_odd);

    }
return 0;
}
