/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useState } from 'react';
import {  StyleSheet, Text, View, TextInput, Button, Dimensions, TouchableOpacity, } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
//import { FlatList } from 'react-native/types_generated/index';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <AppContent />
        </View>
      </SafeAreaView>  
    </SafeAreaProvider>
  );
}

function AppContent() {
//const numColumns = 4;
//const size = Dimensions.get('window').width / numColumns
const [input, setInput] = useState('');
const [first, setFirst] = useState('');
const [action, setAction] = useState('');
const [result, setResult] = useState('');

const butones = [
                ['C', 'delete', '%', '/'],
                ['7', '8', '9', '*'],
                ['4', '5', '6', '-'],
                ['1', '2', '3', '+'],
                ['0', '.', '+/-', '=']
                ];
                
const calculateResult =() =>{
    setResult("resultado");
  }


const tocarBoton = (boton: string) => { //parametro requerido llamando el constante
  if(result.length != 0){
    setResult('');
  }
  if(boton == 'C'){
    setInput('');
    setResult('');
    setFirst('');
    //setInput((valorOriginal) => valorOriginal + boton) //Regresa el valor original mas el nuevo agregado
  }
  else if(boton == 'delete'){
    setInput(input.slice(0, -1));
  }


  else if(first.length !== 0){
    if(boton == '%' || boton == '/' || boton == '*' || boton == '-' || boton == '+'){
      setAction(boton);
    } else if( boton == '+/-'){
      input.startsWith('-') ? setInput(input.slice(1)) : setInput((preb) => '-' + input);
    }
    else if( boton == '.'){
    !input.includes('.') ? setInput((prev) => prev + ".") : null;
    }
    else if(boton == '='){
        if(!Number.isNaN(Number(input)) && !Number.isNaN(Number(first)))
          {
            const num1 = Number(first);
            const num2 = Number(input);
            let res;
            switch(action){
              case '+': res = num1 + num2;
              setResult(String(res));
                break;
              case '-':res = num1 - num2;
              setResult(String(res));
                break;
              case '*':res = num1 * num2;
              setResult(String(res));
                break;
              case '/': res = num1 == 0 ? 'Error' : num1 / num2;
              setResult(String(res));
                break;
              case '%':res = num1 % num2;
              setResult(String(res));
                break;
              
            }
            setFirst('');
            setAction('');
            setInput('');
        }
        
    }
    
    else{
    setInput((valorOriginal) => valorOriginal + boton) //Regresa el valor original mas el nuevo agregado
    }
  } 
  
  else if((boton == '%' || boton == '/' || boton == '*' || boton == '-' || boton == '+') && input.length != 0){
    setAction(boton);
    setFirst(input);
    setInput('');
  }
  else if( boton == '+/-'){
      input.startsWith('-') ? setInput(input.slice(1)) : setInput((preb) => '-' + input);
    }
  else if( boton == '.'){
    !input.includes('.') ? setInput((prev) => prev + ".") : null
  }

  else{
    boton !== '=' ? setInput((valorOriginal) => valorOriginal + boton) : null //Regresa el valor original mas el nuevo agregado
 
  }
}

  return(
      <View >
        <Text style = {{backgroundColor: 'green', height: 70, fontSize: 50,
          borderTopLeftRadius: 13,
          borderTopRightRadius: 13,
          textAlign: 'right' 
        }} >
          {input ? (<Text>{input}</Text>) : (<Text>{result}</Text>)}
          </Text>

        <View style = {{backgroundColor: 'gray'}}>
          {butones.map((filaHorizontal, numeroDeFila) =>( //fila horizontal es 'i' en un for loop
            <View style = {{flexDirection: 'row',justifyContent: 'space-between' }}>
            {filaHorizontal.map((boton, filas) =>

              <TouchableOpacity 
              style = {{flex: 1, alignItems: 'center', justifyContent: 'center', height: 70}}
              onPress={() => tocarBoton(boton)}
              >
                <Text style = {{fontSize: 25}}>
                  {boton}
                </Text>
              </TouchableOpacity>
          )}
          </View>
          )
            )}
        </View>
          <Text style = {{fontSize: 69}}> 
             The result is {result}
          </Text>

      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
