import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useState,
} from 'react';

export const API_BASE_URL =
  "http://10.129.122.163:8000";
export default function CarbonCalculator() {

  const [acre, setAcre] =
    useState('');

  const [crop, setCrop] =
    useState('Rice');

  const [farmingType, setFarmingType] =
    useState('Organic');

  const [result, setResult] =
    useState<any>(null);

  const calculate = () => {

    const acres =
      Number(acre);

    let credits = 0;

    let income = 0;

    // RICE

    if (
      crop === 'Rice'
    ) {

      credits =
        acres * 3;

      income =
        credits * 850;
    }

    // MILLETS

    if (
      crop === 'Millets'
    ) {

      credits =
        acres * 2.5;

      income =
        credits * 900;
    }

    // WHEAT

    if (
      crop === 'Wheat'
    ) {

      credits =
        acres * 1.8;

      income =
        credits * 750;
    }

    // AGROFORESTRY

    if (
      crop === 'Agroforestry'
    ) {

      credits =
        acres * 6;

      income =
        credits * 1200;
    }

    // BONUS

    if (
      farmingType ===
      'Regenerative'
    ) {

      income =
        income * 1.25;
    }

    setResult({

      credits:
        credits.toFixed(1),

      income:
        Math.round(income),

      sustainability:
        92,

      waterSaving:
        28,
    });
  };

  return (

    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#f4fff7',
      }}

      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <View
        style={{
          backgroundColor: '#063b3b',

          paddingTop: 70,
          paddingBottom: 40,
          paddingHorizontal: 24,

          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            fontWeight: '800',

            marginBottom: 18,
          }}
        >
          AI CARBON ESTIMATION
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 46,

            fontWeight: '900',

            lineHeight: 56,

            marginBottom: 20,
          }}
        >
          Carbon Income Calculator 💰
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Estimate carbon credits,
          sustainability score,
          and projected farmer income
          for 2026–2027.
        </Text>

      </View>

      {/* FORM */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#ffffff',

          borderRadius: 34,

          padding: 24,
        }}
      >

        {/* ACRES */}

        <Text
          style={{
            color: '#4b5563',

            fontSize: 16,

            fontWeight: '700',

            marginBottom: 12,
          }}
        >
          Farm Size (Acres)
        </Text>

        <TextInput
          value={acre}
          onChangeText={setAcre}

          keyboardType="numeric"

          placeholder="Enter acreage"

          style={{
            backgroundColor: '#f4fff7',

            height: 66,

            borderRadius: 22,

            paddingHorizontal: 20,

            fontSize: 18,

            marginBottom: 24,
          }}
        />

        {/* CROPS */}

        <Text
          style={{
            color: '#4b5563',

            fontSize: 16,

            fontWeight: '700',

            marginBottom: 12,
          }}
        >
          Select Crop
        </Text>

        <View
          style={{
            flexDirection: 'row',

            flexWrap: 'wrap',

            marginBottom: 24,
          }}
        >

          {[
            'Rice',
            'Millets',
            'Wheat',
            'Agroforestry',
          ].map((item) => (

            <TouchableOpacity

              key={item}

              onPress={() =>
                setCrop(item)
              }

              style={{
                backgroundColor:
                  crop === item
                    ? '#16a34a'
                    : '#f4fff7',

                paddingHorizontal: 18,

                paddingVertical: 14,

                borderRadius: 18,

                marginRight: 12,

                marginBottom: 12,
              }}
            >

              <Text
                style={{
                  color:
                    crop === item
                      ? '#ffffff'
                      : '#063b3b',

                  fontWeight: '800',
                }}
              >
                {item}
              </Text>

            </TouchableOpacity>
          ))}

        </View>

        {/* FARMING TYPE */}

        <Text
          style={{
            color: '#4b5563',

            fontSize: 16,

            fontWeight: '700',

            marginBottom: 12,
          }}
        >
          Farming Practice
        </Text>

        <View
          style={{
            flexDirection: 'row',

            marginBottom: 30,
          }}
        >

          {[
            'Organic',
            'Regenerative',
          ].map((item) => (

            <TouchableOpacity

              key={item}

              onPress={() =>
                setFarmingType(item)
              }

              style={{
                backgroundColor:
                  farmingType === item
                    ? '#16a34a'
                    : '#f4fff7',

                paddingHorizontal: 22,

                paddingVertical: 14,

                borderRadius: 18,

                marginRight: 14,
              }}
            >

              <Text
                style={{
                  color:
                    farmingType === item
                      ? '#ffffff'
                      : '#063b3b',

                  fontWeight: '800',
                }}
              >
                {item}
              </Text>

            </TouchableOpacity>
          ))}

        </View>

        {/* BUTTON */}

        <TouchableOpacity

          onPress={calculate}

          style={{
            backgroundColor: '#16a34a',

            height: 72,

            borderRadius: 24,

            justifyContent: 'center',
            alignItems: 'center',
          }}
        >

          <Text
            style={{
              color: '#ffffff',

              fontSize: 22,

              fontWeight: '900',
            }}
          >
            Calculate Earnings
          </Text>

        </TouchableOpacity>

      </View>

      {/* RESULTS */}

      {result && (

        <View
          style={{
            marginHorizontal: 20,

            backgroundColor: '#063b3b',

            borderRadius: 34,

            padding: 28,

            marginBottom: 60,
          }}
        >

          <Text
            style={{
              color: '#9acd32',

              fontSize: 18,

              marginBottom: 12,
            }}
          >
            AI ESTIMATION REPORT
          </Text>

          <Text
            style={{
              color: '#ffffff',

              fontSize: 34,

              fontWeight: '900',

              marginBottom: 28,
            }}
          >
            Estimated Earnings 🌱
          </Text>

          {[
            [
              'Carbon Credits',
              result.credits,
            ],

            [
              'Estimated Income',
              `₹${result.income}`,
            ],

            [
              'Sustainability Score',
              `${result.sustainability}%`,
            ],

            [
              'Water Savings',
              `${result.waterSaving}%`,
            ],
          ].map((item, index) => (

            <View

              key={index}

              style={{
                flexDirection: 'row',

                justifyContent:
                  'space-between',

                marginBottom: 20,
              }}
            >

              <Text
                style={{
                  color: '#dcfce7',

                  fontSize: 18,
                }}
              >
                {item[0]}
              </Text>

              <Text
                style={{
                  color: '#ffffff',

                  fontSize: 20,

                  fontWeight: '900',
                }}
              >
                {item[1]}
              </Text>

            </View>
          ))}

        </View>
      )}

    </ScrollView>
  );
}