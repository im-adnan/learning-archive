
 #include<stdio.h>
 #include<string.h>
 struct gradeCard
 {
 int enroll;
 char course[5][10];
 int theory[5];
 int asgmt[5];
 int wgTheory[5];
 int wgAsgmt[5];
 char status[5][15];
}
std[20];
int main()
{
int i, j ;

for(i=0; i<20; i++){
printf("\n\nEnter student data...\n") ;
printf("Student %d :-\n",i+1) ;
printf("Enrollment No.:\t") ;
scanf("%d\n",&std[i].enroll) ;
strcpy(std[i].course[0],"FEG02") ;
strcpy(std[i].course[1],"ECO01") ;
strcpy(std[i].course[2],"BCS011") ;
strcpy(std[i].course[3],"BCS012") ;
strcpy(std[i].course[4],"BCSL013") ;

for(j=0; j<5; j++){
printf("%s theory marks:\t",std[i].course[j]) ;
scanf("%d\n",&std[i].theory[j]) ;
printf("%s asgmt marks:\t",std[i].course[j]) ;
scanf("%d\n",&std[i].asgmt[j]) ;
std[i].wgTheory[j] = 0.75*std[i].theory[j] ;
std[i].wgAsgmt[j] = 0.25*std[i].asgmt[j] ;
if((std[i].wgTheory[j]+std[i].wgAsgmt[j])<40)
strcpy(std[i].status[j],"Not Completed") ;
else
strcpy(std[i].status[j],"Completed") ;
}

}
printf("Data Entry Completed...\n") ;
printf("Press Enter.") ;

printf("See grade card one by one...\n\n") ;

for(int i=0; i<20; i++){
printf("Enrollment No. :\t%d\n\n", std[i].enroll) ;
printf("Subject\tTheory\tAsgmt\twgTheory\twgAsgmt\tStatus\n") ;

for(j=0; j<5; j++){
printf("%s\t%d\t%d\t%d\t%d\t%s\n", std[i].course[j], std[i].theory[j],
std[i].asgmt[j], std[i].wgTheory[j], std[i].wgAsgmt[j], std[i].status[j]) ;

}


printf("\n\n") ;
}
printf("THE END...") ;
return 0;
}