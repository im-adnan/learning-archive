#include<stdio.h>
int main()
{
	char trex[]={"t-rex"};
	int i=0;
	while(trex[i]!='\0'){
		if(trex[i]=='r'){
			trex[i]='s';}
		i++;
	}
	char* s_word=&trex[2];
	printf("%s\n",s_word);
}
