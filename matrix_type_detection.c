#include <stdio.h>
struct sp
{
	int row, col;
	int mat[10][10];
	int sp[50][3];
};
int convsp(struct sp *M)
{
	int e = 1, i, j;
	printf("enter number of rows and columns in the matrix\n");
	scanf("%d%d", &M->row, &M->col);
	printf("enter the matrix\n");
	for (i = 0; i < M->row; ++i)
		for (j = 0; j < M->col; ++j)
		{
			scanf("%d", &M->mat[i][j]);
			if (M->mat[i][j] != 0)
			{
				M->sp[e][0] = i;
				M->sp[e][1] = j;
				M->sp[e][2] = M->mat[i][j];
				e++;
			}
		}
	M->sp[0][0] = M->row;
	M->sp[0][1] = M->col;
	M->sp[0][2] = e - 1;
	return M->sp[0][2];
}
mult(struct sp M1, int e1, struct sp M2, int e2)
{
	int sum[3][3], i, j, k1, k2;
	for (i = 0; i < 3; ++i)
		for (j = 0; j < 3; ++j)
			sum[i][j] = 0;
	for (i = 1; i <= e1; ++i)
		for (j = 1; j <= e2; ++j)
			if (M1.sp[i][1] == M2.sp[j][0])
			{
				k1 = M1.sp[i][0];
				k2 = M2.sp[j][1];
				sum[k1][k2] += M1.sp[i][2] * M2.sp[j][2];
			}
	printf("\nproduct matrix\n");
	for (i = 0; i < M1.row; ++i)
	{
		for (j = 0; j < M2.col; ++j)
			printf("%d\t", sum[i][j]);
		printf("\n");
	}
}
void printsp(int n, struct sp matx)
{
	int i, j;
	for (i = 0; i <= n; ++i)
	{
		for (j = 0; j < 3; ++j)
			printf("%d\t", matx.sp[i][j]);
		printf("\n");
	}
}
int main()
{
	int ele1, ele2;
	struct sp m1, m2;
	ele1 = convsp(&m1);
	printf("\n SPARSE MATRIX1\n");
	printsp(ele1, m1);
	ele2 = convsp(&m2);
	printf("\n SPARSE MATRIX2\n");
	printsp(ele2, m2);
	if (m1.row != m2.col)
		printf("matrices are not compatible for multiplication");
	else
		mult(m1, ele1, m2, ele2);
}
