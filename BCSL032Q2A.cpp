#include <iostream>
using namespace std;
class MatrixType
{
 int matrix[30][30];
 int row,col;
public:
 MatrixType(int, int);
 void display();
 void operator+(MatrixType);
 MatrixType()
 {}
};
MatrixType::MatrixType(int r, int c)
{
 row = r;
 col = c;
 for(int i = 0; i < row; i++)
 {
 for(int j = 0; j < col; j++)
 {
 cout << "Enter data in ["<<i<<"]["<<j<<"] :";
 cin >> matrix[i][j]; }
 }
}
void MatrixType::display()
{
 for(int i = 0; i < row; i++)
 {
 for(int j = 0; j < col; j++)
 {
 cout << matrix[i][j] <<"\t";
 }
 cout << endl;
 }
}
void MatrixType::operator+(MatrixType t)
{
 if(row == t.row && col == t.col)
 {
 for(int i = 0; i < row; i++)
 {
 for(int j = 0; j < col; j++)
 {
 cout << matrix[i][j] + t.matrix[i][j] <<"\t";
 }
 cout<<endl;
 }
 }
 else {
 cout << "Unequal matrices. Addition can't be done!!";
 }
}
int main()
{
 cout<<"Matrix A "<<endl;
 MatrixType A(2,4);
 A.display();
 cout<<"\nMatrix B "<<endl;
 MatrixType B(2,4);
 B.display();
 cout<<"sum of matrices \n";
 A+B;
 return 0;
}

