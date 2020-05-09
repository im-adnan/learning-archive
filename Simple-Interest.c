#include <stdio.h>
#include <math.h>

 int main()
 {
    float p,r,t,SI,CI;
 	printf("Enter Principle\n");
 	scanf("%f",&p);
 	printf("Enter Rate\n");
 	scanf("%f",&r);
 	printf("Enter Time\n");
 	scanf("%f",&t);


 	SI=(p*r*t)/100;
 	printf("\nSimple intrest is\n %f",SI);
 	CI=p*(pow((1+r/100),t)-1);
 	printf("\nCompound intrest is\n %f",CI);

return 0;

 }
