export type Category = 'Camisetas' | 'Bermudas' | 'Bonés' | 'Tênis'
export type Product = { id: number; name: string; brand: string; category: Category; price: number; description: string; sizes: string[]; colors: string[]; image: string }

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`
export const products: Product[] = [
  {id:1,name:'Camiseta Tommy Hilfiger Essential',brand:'Tommy Hilfiger',category:'Camisetas',price:249.9,description:'Algodão premium com caimento regular e acabamento impecável.',sizes:['P','M','G','GG'],colors:['Branco','Azul-marinho'],image:image('photo-1521572163474-6864f9cf17ab')},
  {id:2,name:'Camiseta Ralph Lauren Classic Fit',brand:'Ralph Lauren',category:'Camisetas',price:329.9,description:'Uma peça essencial, feita para compor looks com presença.',sizes:['P','M','G'],colors:['Preto','Off-white'],image:image('photo-1521572163474-6864f9cf17ab')},
  {id:3,name:'Polo Lacoste Básica',brand:'Lacoste',category:'Camisetas',price:449.9,description:'Visual atemporal e tecido de toque macio para o dia a dia.',sizes:['P','M','G','GG'],colors:['Verde','Branco'],image:image('photo-1521572163474-6864f9cf17ab')},
  {id:4,name:'Camiseta Champion Logo',brand:'Champion',category:'Camisetas',price:239.9,description:'Camiseta casual com construção confortável e estética urbana.',sizes:['P','M','G'],colors:['Cinza','Preto'],image:image('photo-1521572163474-6864f9cf17ab')},
  {id:5,name:'Bermuda Tommy Hilfiger Chino',brand:'Tommy Hilfiger',category:'Bermudas',price:289.9,description:'Bermuda chino de corte limpo e versátil.',sizes:['38','40','42','44'],colors:['Areia','Azul-marinho'],image:image('photo-1591195853828-11db59a44f6b')},
  {id:6,name:'Bermuda Ralph Lauren Casual',brand:'Ralph Lauren',category:'Bermudas',price:369.9,description:'Acabamento premium para momentos descontraídos.',sizes:['38','40','42'],colors:['Bege','Preto'],image:image('photo-1591195853828-11db59a44f6b')},
  {id:7,name:'Boné Lacoste Sport',brand:'Lacoste',category:'Bonés',price:229.9,description:'Boné de aba curva com estilo discreto e sofisticado.',sizes:['Único'],colors:['Verde-escuro','Branco'],image:image('photo-1588850561407-ed78c282e89b')},
  {id:8,name:'Boné Champion Classic',brand:'Champion',category:'Bonés',price:219.9,description:'O acabamento final perfeito para um look urbano.',sizes:['Único'],colors:['Preto','Vinho'],image:image('photo-1588850561407-ed78c282e89b')},
  {id:9,name:'Tênis Veja Campo White',brand:'Veja',category:'Tênis',price:699.9,description:'Tênis de perfil minimalista, ideal para uso cotidiano.',sizes:['37','38','39','40','41','42'],colors:['Branco'],image:image('photo-1600185365483-26d7a4cc7519')},
  {id:10,name:'Tênis Lacoste Carnaby',brand:'Lacoste',category:'Tênis',price:649.9,description:'Silhueta clássica com toque refinado e conforto.',sizes:['38','39','40','41','42'],colors:['Branco','Preto'],image:image('photo-1600185365483-26d7a4cc7519')},
  {id:11,name:'Tênis Golden Goose Superstar',brand:'Golden Goose',category:'Tênis',price:2499.9,description:'Acabamento artesanal para um visual marcante.',sizes:['38','39','40','41'],colors:['Branco','Prata'],image:image('photo-1600185365483-26d7a4cc7519')},
  {id:12,name:'Tênis Nike Air Force 1',brand:'Nike Air Force',category:'Tênis',price:799.9,description:'Uma referência urbana com construção icônica.',sizes:['38','39','40','41','42'],colors:['Branco'],image:image('photo-1600185365483-26d7a4cc7519')},
  {id:13,name:'Tênis Nike Dunk Low',brand:'Nike Dunk',category:'Tênis',price:899.9,description:'Perfil baixo, design expressivo e conforto diário.',sizes:['38','39','40','41','42'],colors:['Cinza','Preto'],image:image('photo-1600185365483-26d7a4cc7519')}
]
