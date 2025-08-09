#include<iostream>
using namespace std;
class Compte{
	private:
		string nom;
		int age;
		float solde;
	public:
		Compte(string n,int a,float s){
			nom=n;
			age=a;
			solde=s;
			cout<<"la compte est creer"<<endl;
		
		}
		~Compte(){
			cout<<"la compte est supprimer"<<endl;
		}
		void deposer(float d){
			solde=solde+d;
		}
		void retrie(float d){
			solde=solde-m;
		}
		void affiche(){
			cout<<"nom:"<<nom<<"age:"<<age<<"solde:"<<solde<<endl;
		}
};
void main(){
	Compte c1("ali",19,125.36);
	Compte c2("moh",20,653.98);
	c1.affiche();
	c2.affiche();
	c1.deposer(96.5);
	c2.retrie(100);
	
}
