import React, { Component } from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'

export default function StylingCards () {
  
    return (
        <>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}  >
        <View style={[styles.colourCard, styles.colorCard1]}><Text>1</Text></View>
        <View style={[styles.colourCard, styles.colorCard2]}><Text>2</Text></View>
        <View style={[styles.colourCard, styles.colorCard3]}><Text>3</Text></View>
      </View>
      <View>  <Text> textInComponent </Text>  </View>
      <View style={styles.container}>
        <ScrollView  horizontal={true} showsHorizontalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <View><Text style={styles.box}>Hi</Text></View>
        <View><Text style={styles.box}>HELLO</Text></View>
        <View><Text style={styles.box}>BAAGUNNARA</Text></View>
        <View><Text style={styles.box}>BAAGUNNARA</Text></View>
        <View><Text style={styles.box}>BAAGUNNARA</Text></View>
        <View><Text style={styles.box}>FINE</Text></View>
        </View>
        </ScrollView>
      </View>
      <View>    
        <Text numberOfLines={4}>
            hi. hello world. how are you? i am fine. thank you. how are you doing? i am doing good. what about you? i am also doing good. have a nice day.
            where are you from? i am from india. what about you? i am from india too. nice to meet you. nice to meet you too. have a great day. you too.
        </Text>
        <View>
            <Image source={{uri: 'https://reactnative.dev/img/tiny_logo.png'}} style={{width: 300, height: 300, marginHorizontal: 50, marginVertical: 20}} />
        </View>


      </View>
      </>
    )
}

const styles = StyleSheet.create({
    colourCard: {
        padding: 10,
        borderRadius: 5,
        marginBottom: 50,
        width: 100,
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    colorCard1:{
        backgroundColor: 'lightgreen',
    },
    colorCard2:{
        backgroundColor: 'lightcoral',
    },
    colorCard3:{
        backgroundColor: 'lightblue',
    },
    container:{
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    box: {
        textAlign: 'center',
        width: 100,
        height: 100,
        backgroundColor: 'lightgray',
        marginTop: 30,
        marginHorizontal: 5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },


})
