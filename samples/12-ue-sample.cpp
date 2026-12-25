// UE sample actor (sample, not a client case)
#include "SampleDoor.h"
ASampleDoor::ASampleDoor(){ PrimaryActorTick.bCanEverTick = true; }
void ASampleDoor::BeginPlay(){ Super::BeginPlay(); }
void ASampleDoor::Tick(float DeltaTime){
  Super::Tick(DeltaTime);
  if (bOpening) AddActorLocalRotation(FRotator(0.f, 45.f * DeltaTime, 0.f));
}
