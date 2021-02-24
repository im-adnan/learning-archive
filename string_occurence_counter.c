#include <stdio.h>
#include <string.h>
struct paragraph
{
    char words[15];
    int occ;
} p[50];
int main()
{
    system("clear");
    int i = 0, j = 0, k = 0, flag = 0;
    char w[15], ch = 0;
    strcpy(w, " ");
    printf("Enter the paragraph\n");
    while (ch != '\n')
    {
        flag = 0;
        strcpy(p[j].words, "");
        p[j].occ = 1;
        ch = getchar();
        w[i] = ch;
        i++;
        if (ch == ' ')
        {
            w[i] = '\0';
            for (k = 0; k <= j; ++k)
                if (strcmp(p[k].words, w) == 0)
                {
                    p[k].occ++;
                    flag = 1;
                }
            if (flag == 0)
            {
                strcpy(p[j].words, w);
                ++j;
            }
            strcpy(w, " ");
            i = 0;
        }
    }
    printf("words\t\toccurance\n");
    for (i = 0; i < j; i++)
        printf("%s\t\t%d\n", p[i].words, p[i].occ);
    return 0;
}
