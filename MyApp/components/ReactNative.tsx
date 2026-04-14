import React, { Component } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { ScrollView } from 'react-native'

const styles = StyleSheet.create({
  topText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    backgroundColor: 'skyblue',
    padding: 10,
    borderRadius: 5,
    marginBottom: 50,
  },
    headerDiscription: {
        textAlign: 'center',
        fontSize: 16,
        color: 'black',
        fontWeight: 'bold',
        marginVertical: 10,
    },
    container: {
        backgroundColor: 'lightgray',
        padding: 10,
        margin: 10,
        borderRadius: 5,
        height: 80,
    },
    headder: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    
    description: {
        fontSize: 12,
        color: 'gray',
    },

})

export function ReactNative() {
    const textInComponent = [
        {
            headding: 'hello world',
            description: 'Learn the basics of React Native.',
        },
        {
            headding: 'Fast Refresh',
            description: 'see edits instantly',
        },
        {
            headding: 'DevTools',
            description: 'view logs & debug your app ',
        },
        {
            headding: 'Components',
            description: 'view component and APIs.',
        },
        {
            headding: 'Style',
            description: 'use the style props.',
        },
        {
            headding: 'Layout',
            description: 'Flexbox and layout techniques.',
        },
        {
            headding: 'hello world',
            description: 'Learn the basics of React Native.',
        },
        {
            headding: 'Fast Refresh',
            description: 'see edits instantly',
        },
        {
            headding: 'DevTools',
            description: 'view logs & debug your app ',
        },
        {
            headding: 'Components',
            description: 'view component and APIs.',
        },
        {
            headding: 'Style',
            description: 'use the style props.',
        },
        {
            headding: 'Layout',
            description: 'Flexbox and layout techniques.',
        },
        {
            headding: 'Navigation',
            description: 'Move between screens.',
        },{
            headding: 'Navigation',
            description: 'Move between screens.',
        },
        
        
       
    ]
  return (
    <>
    <View>
      <Text style={styles.topText}>💡 Open App.tsx to get started</Text>
    </View>
    <View>
        <Text style={styles.headerDiscription}>Learn & Explore</Text>
    </View>
    <ScrollView>
    <View>
        {textInComponent.map((item, index) => (
            <View key={index} style={styles.container}>
                <Text style={styles.headder}>{item.headding}</Text>
                <Text style={styles.description}>{item.description}</Text>
            </View>
        ))}
    </View>
    </ScrollView>
    </>
    

    )
  }


export default ReactNative
