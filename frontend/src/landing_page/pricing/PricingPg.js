import React from 'react'
import HeroSection from './HeroSection'
import Brokerage from './Brokerage'
import AccountOpeningTable from './AccountOpeningTable'
import DematAMCTable from './DematAMCTable'
import ValueAddedServicesTable from './ValueAddedServicesTable'
import ChargesAccordion from './ChargesAccordion'
import Disclaimer from './Disclaimer'

function PricingPg() {
  return (
    <div>
      <HeroSection/>
      <Brokerage/>
      <AccountOpeningTable />
      <DematAMCTable />
      <ValueAddedServicesTable />
      <ChargesAccordion />
      <Disclaimer />
    </div>
  )
}

export default PricingPg