import { Text, View, TouchableOpacity, Image, Alert } from 'react-native';
import React, { useState } from 'react';

const ProductCard = ({ product, onPress }) => { 
    const [quantity, setQuantity] = useState(1);
    
    const incrementQuantity = () => {
        setQuantity(prevQuantity => prevQuantity + 1);
    };

    const decrementQuantity = () => {
        setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1));
    };

    const totalPrice = product.price * quantity;

    const handleBuyNow = () => {
        Alert.alert(
            "🛒 สั่งซื้อสินค้า", 
            `คุณต้องการซื้อ ${product.name} จำนวน ${quantity} เล่ม\nรวมเป็นเงิน: ฿${totalPrice.toFixed(2)} ใช่หรือไม่?`
        );
    };
    
    return (
        <TouchableOpacity 
            className='bg-amber-900/5 shadow-2xl rounded-xl p-3 mb-5 border-l-4 border-amber-600 active:opacity-80'
            onPress={onPress} 
        >
            <View className='flex-row items-center'>
                
                <View className='w-24 h-32 rounded-lg overflow-hidden shadow-xl border border-amber-800/50'> 
                    <Image 
                        className="w-full h-full object-cover" 
                        source={{ uri: product.image }}
                    />
                </View>
                
                <View className='flex-1 ml-4 justify-between self-stretch'>
                    
                    <View>
                        <Text className='text-lg font-extrabold text-amber-900 leading-snug' numberOfLines={2}>
                            {product.name}
                        </Text>
                        <Text className='text-xs text-gray-600 mt-1' numberOfLines={3}>
                            {product.description}
                        </Text>
                    </View>
                    
                    <View className='mt-2'>
                        <View className='flex-row items-center justify-start mb-2'>
                            <Text className='text-sm text-gray-700 font-bold mr-2'>จำนวน:</Text>
                            
                            <TouchableOpacity 
                                className='px-2 py-1 bg-amber-200 rounded-full active:bg-amber-300'
                                onPress={decrementQuantity}
                            >
                                <Text className='text-base font-extrabold text-amber-900'>-</Text>
                            </TouchableOpacity>
                            
                            <Text className='text-lg font-bold text-amber-900 mx-3'>{quantity}</Text>
                            
                            <TouchableOpacity 
                                className='px-2 py-1 bg-amber-600 rounded-full active:bg-amber-700'
                                onPress={incrementQuantity}
                            >
                                <Text className='text-base font-extrabold text-white'>+</Text>
                            </TouchableOpacity>
                        </View>

                        <View className='flex-row justify-between items-center'> 
                            <View>
                                <Text className='text-xs text-gray-500'>รวม:</Text>
                                <Text className='text-2xl font-black text-red-700'>
                                    ฿{totalPrice.toFixed(2)} 
                                </Text>
                            </View>
                            
                            <TouchableOpacity 
                                className='px-4 py-2 bg-red-600 rounded-full shadow-md active:bg-red-700'
                                onPress={handleBuyNow}
                            >
                                <Text className='text-sm font-bold text-white'>
                                    สั่งซื้อทันที 🛒
                                </Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                    
                </View>
            </View>
        </TouchableOpacity>
    );
}
 
export default ProductCard;