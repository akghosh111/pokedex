import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";



interface AbilityItem {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

interface MoveItem {
  move: {
    name: string;
    url: string;
  };
}


const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);


export default function Details() {
  
    const [abilities, setAbilities] = useState<string[]>([]);
    const [moves, setMoves] = useState<string[]>([]);

    const params = useLocalSearchParams();

    console.log(params.name);

    useEffect(() => {
      if (params.name) {
        fetchPokemonByName(params.name as string);
      }
    }, [params.name])

    // async function fetchPokemonByName(name: string) {
    //   try {
    //     const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    //     const data = await response.json();
    //     console.log(data)
    //   } catch (e) {
    //      console.log(e)
    //   }
    // }

    async function fetchPokemonByName(name: string) {
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await response.json();

        const abilities = data.abilities as AbilityItem[];
        const moves = data.moves as MoveItem[];

        


        
        setAbilities(abilities.map(a => cap(a.ability.name)));

        
        setMoves(moves.map(m => cap(m.move.name)));

      } catch (e) {
        console.log(e);
      }
    }

  

  
  return (
    <>
      <Stack.Screen options={{ title: cap(params.name as string)  }}/>
        <ScrollView
          contentContainerStyle={{
            gap: 16,
            padding: 16,
          }}
        >
          <View>
            <Text style={styles.name}>Powers</Text>
            <Text>{abilities.join("\n")}</Text>
            <Text style={styles.name}>Moves</Text>
            <Text>{moves.join("\n")}</Text>
          </View>
          
        </ScrollView>
    </>
  );
}



const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  type: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'gray',
    textAlign: 'center',
  },
});