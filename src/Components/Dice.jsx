import React, { useState } from 'react'
import { Container, Image, Text,Title, Button, Stack, Group, Card, Center} from '@mantine/core'
import './Dice.css'


export default function Dice() {
  const [number , setNumber] = useState(2)
  const [rollCount, setRollCount] = useState(0)
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    
    if(isRolling) return;
    setIsRolling(true)

    setRollCount(prev => prev + 1);
    setNumber(randomNumber);

    setTimeout(() => {
      setIsRolling(false)
    }, 1000);
  }

  const reset = () => {
    setNumber(1);
    setRollCount(0);
  }
  return (
    <Container size={'xs'} >
      <Stack align='center' gap={'lg'} mt={'lg'}>
       <Group 
        bg={'#F4F0EB'} 
        w={'100%'} 
        justify='space-around'
        p={'xs'}
        style={{borderRadius: '10px'}}
       >
         <Title 
          c='#1B365D'
          ff={'monospace'}
          fw={800}
          order={2}>
         Dice Roll App  
         </Title>
         
         </Group>
        
        <Card
        w={220}
        h={230}
        shadow='md'
        pr={'lg'}
        withBorder
        >
         <Center>
          <Image 
            m={'lg'}
            className='dice-image'
            key={rollCount}
            src={`/images/dice-${number}.png`}
            w={150}
            h={150}
            fit='contain'
            />
          </Center> 
        </Card>
       <Text
        style={{border: '1px solid #1B365D', borderRadius: '5px'}}
        w={40}
        c={'blue'}
        align='center'
        shadow='lg'
       >{rollCount}</Text>
       <Group
        gap={'lg'}
        >
          <Button 
          fw={700}
          variant="gradient"
          gradient={{ from: 'blue', to: 'cyan', deg: 90 }}
          size='sm'
          onClick={rollDice}
          disabled={isRolling}
          >Roll</Button>
          <Button
          onClick={reset}
          variant="gradient"
          gradient={{ from: 'blue', to: 'cyan', deg: 90 }}
          >Reset</Button>
         </Group>

      </Stack>
    </Container>
  )
}
