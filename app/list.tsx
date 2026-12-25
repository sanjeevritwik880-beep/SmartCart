import {products} from '../src/data';
import {useStore} from '../src/store';
import {Btn,Card,Screen,T} from '../src/ui';
export default function List(){const {list,cart,toggleList}=useStore();
 return <Screen>{!list.length&&<T>Your list is empty. Add items from Home.</T>}
 {[...list].sort((a,b)=>products[a].aisle-products[b].aisle).map(id=><Card key={id}><T bold>{cart[id]?'✅':'⬜'} {products[id].name} · Aisle {products[id].aisle}</T><Btn title="Remove" onPress={()=>toggleList(id)}/></Card>)}</Screen>}
