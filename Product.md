# What changed on the screen?

[Watch the 77-second walkthrough](https://raw.githubusercontent.com/Kingdaddy007/refuel-run-viewing/main/product/Refuel%20Run%20walkthrough.mp4). If your browser offers a download, these three frames from the same film tell the story here.

Favour’s original preview connected customer, station and courier. It already included partial refills, seller choice and checks to identify the cylinder. These independent design studies asked what the household could rely on at each step.

### Before payment · 00:10

<img src="product/scene-10.jpg" width="300" alt="Ada reviews 3 kg reserved, ₦4,500 gas and ₦1,000 pickup and return, before paying.">

Ada can see what the trip adds before she pays. A gas amount and an absolute spending ceiling are different instructions. The customer simulation subtracts the trip first when the ceiling applies. A real reservation would need a reliable station record.

### On the way home · 00:27

<img src="product/scene-27.jpg" width="300" alt="The screen says paid and shows zero kilograms delivered while Ada checks her cylinder.">

Look at the delivered amount. Zero is correct while Ada is waiting. If the refill fails after collection, returning the money and bringing the empty cylinder back are separate duties. Either can happen first.

### The recipient decides · 00:56

<img src="product/scene-56.jpg" width="300" alt="Mum can collect 3 kg and keep ₦1,000 or collect 3.6 kg and keep ₦100.">

A separate ₦5,500 budget gives Mum three options. Delivery uses the full amount for 3 kg and the trip. Collection leaves ₦1,000 for 3 kg or ₦100 for 3.6 kg. In the film she spends ₦900 later. That route takes another trip. The example assumes a constant price and simulated credit.

## What an AI can check

The [customer source](customer/Refuel%20Run.html) contains `quote`, `capChoice`, `gift` and `recovery`. The [station source](station/Station.html) contains `totals`, `walk`, `refund` and `empty`. The [case record](product/Refuel%20Run.json) reports simulations. The [open systems](product/Readiness.md) still need real-world verification.

If Favour wants to try a demo, an assistant with her permission and local browser access can open customer/Phone preview.html or station/Station.html from a checkout. Use fictional inputs. GitHub displays source. The two local demos do not exchange orders. No installation is needed.
